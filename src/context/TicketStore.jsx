import { useMemo, useState } from "react";
import { TicketStoreContext } from "./ticketStore";
import {
  FORMS,
  MODULES,
  nextTicketNo,
  nowIso,
  seedProjects,
  seedTickets,
  seedUsers,
} from "../data/mockData";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function TicketStoreProvider({ children }) {
  const [users, setUsers] = useState(() => clone(seedUsers));
  const [projects, setProjects] = useState(() => clone(seedProjects));
  const [tickets, setTickets] = useState(() => clone(seedTickets));

  const api = useMemo(() => {
    const userById = (id) => users.find((u) => u.id === id);
    const projectById = (id) => projects.find((p) => p.id === id);
    const moduleById = (id) => MODULES.find((m) => m.id === id);

    const enrichTicket = (ticket) => {
      const project = projectById(ticket.projectId);
      const module = moduleById(ticket.moduleId);
      const sender = userById(ticket.senderId);
      const receiver = userById(ticket.receiverId);
      return {
        ...ticket,
        projectName: project?.name ?? "—",
        clientName: project?.clientName ?? "—",
        moduleName: module?.name ?? "—",
        senderName: sender?.userName ?? "—",
        receiverName: receiver?.userName ?? "—",
      };
    };

    return {
      users,
      projects,
      tickets: tickets.map(enrichTicket),
      modules: MODULES,
      forms: FORMS,
      userById,
      projectById,
      moduleById,
      modulesForProject: (projectId) => MODULES.filter((m) => m.projectId === projectId),
      formsForModule: (moduleId) => FORMS.filter((f) => f.moduleId === moduleId),
      usersForProject: (projectId) => {
        const project = projectById(projectId);
        if (!project) return [];
        return users.filter((u) => project.userIds.includes(u.id));
      },
      authenticate(userCode, password) {
        const match = users.find(
          (u) => u.userCode.toLowerCase() === String(userCode).trim().toLowerCase() && u.password === password,
        );
        if (!match) return null;
        const safe = { ...match };
        delete safe.password;
        return safe;
      },
      createTicket(payload, actor) {
        const ticket = {
          id: `t${Date.now()}`,
          ticketNo: nextTicketNo(tickets),
          ticketDate: nowIso(),
          receiverId: null,
          allocationRemarks: "",
          status: "Pending Allocation",
          ...payload,
          senderId: actor.id,
          history: [
            {
              at: nowIso(),
              by: actor.userName,
              action: "Ticket generated",
              note: payload.description,
            },
          ],
        };
        setTickets((prev) => [ticket, ...prev]);
        return ticket;
      },
      allocateTicket(ticketId, { receiverId, allocationRemarks }, actor) {
        setTickets((prev) =>
          prev.map((ticket) => {
            if (ticket.id !== ticketId) return ticket;
            return {
              ...ticket,
              receiverId,
              allocationRemarks,
              status: "Allocated",
              history: [
                ...ticket.history,
                { at: nowIso(), by: actor.userName, action: "Allocated", note: allocationRemarks },
              ],
            };
          }),
        );
      },
      reportTicket(ticketId, action, note, actor) {
        const statusMap = {
          Continue: "In Progress",
          "Send Back": "Sent Back",
          "Action Taken": "Closed",
        };
        setTickets((prev) =>
          prev.map((ticket) => {
            if (ticket.id !== ticketId) return ticket;
            return {
              ...ticket,
              status: statusMap[action] ?? ticket.status,
              history: [...ticket.history, { at: nowIso(), by: actor.userName, action, note: note || "" }],
            };
          }),
        );
      },
      saveUser(record) {
        setUsers((prev) => {
          const exists = prev.some((u) => u.id === record.id);
          const next = exists ? prev.map((u) => (u.id === record.id ? record : u)) : [...prev, record];
          setProjects((projectsPrev) =>
            projectsPrev.map((project) => {
              const bound = record.projectIds?.includes(project.id);
              const hasUser = project.userIds.includes(record.id);
              if (bound && !hasUser) return { ...project, userIds: [...project.userIds, record.id] };
              if (!bound && hasUser) return { ...project, userIds: project.userIds.filter((id) => id !== record.id) };
              return project;
            }),
          );
          return next;
        });
      },
      saveProject(record) {
        setProjects((prev) => {
          const exists = prev.some((p) => p.id === record.id);
          return exists ? prev.map((p) => (p.id === record.id ? record : p)) : [...prev, record];
        });
        setUsers((prev) =>
          prev.map((user) => {
            const bound = record.userIds.includes(user.id);
            const hasProject = user.projectIds.includes(record.id);
            if (bound && !hasProject) return { ...user, projectIds: [...user.projectIds, record.id] };
            if (!bound && hasProject) return { ...user, projectIds: user.projectIds.filter((id) => id !== record.id) };
            return user;
          }),
        );
      },
    };
  }, [users, projects, tickets]);

  return <TicketStoreContext.Provider value={api}>{children}</TicketStoreContext.Provider>;
}
