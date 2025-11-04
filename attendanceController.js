import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const createAttendance = async (req, res) => {
  try {
    const { userId, status } = req.body; // status: 'hadir' | 'izin' | 'alpha'
    const attendance = await prisma.attendance.create({
      data: { userId, status, date: new Date() },
    });
    res.status(201).json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getHistory = async (req, res) => {
  try {
    const { user_id } = req.params;
    const history = await prisma.attendance.findMany({
      where: { userId: Number(user_id) },
      orderBy: { date: "desc" },
    });
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getSummary = async (req, res) => {
  try {
    const { user_id } = req.params;
    const summary = await prisma.attendance.groupBy({
      by: ["status"],
      where: { userId: Number(user_id) },
      _count: { status: true },
    });
    res.json(summary);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
