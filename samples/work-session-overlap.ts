// Source excerpt: ManagerDashboardHelpers (NestJS / Prisma).
// Class context and Prisma service are not included in this excerpt.
  private async sumWorkMinutesFromWorkSessions(params: {
    organizationId: number;
    start: Date;
    end: Date;
  }): Promise<number> {
    const sessions = await this.prisma.workSession.findMany({
      where: {
        shift: {
          organizationId: params.organizationId,
        },
        type: { in: ['TASK', 'IDLE'] },
        startedAt: { lt: params.end },
        OR: [{ endedAt: null }, { endedAt: { gt: params.start } }],
      },
      select: {
        startedAt: true,
        endedAt: true,
      },
    });

    let totalMinutes = 0;
    const now = new Date();
    for (const session of sessions) {
      const effectiveEnd = session.endedAt ?? now;
      const start = session.startedAt > params.start ? session.startedAt : params.start;
      const end = effectiveEnd < params.end ? effectiveEnd : params.end;
      if (end > start) {
        totalMinutes += (end.getTime() - start.getTime()) / (1000 * 60);
      }
    }

    return totalMinutes;
  }

