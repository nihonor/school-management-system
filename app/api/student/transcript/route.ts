import { NextResponse } from "next/server";

// This route returns a CSV "transcript" placeholder.
// You can replace this with a real transcript generator (PDF/CSV) backed by your DB.
export async function GET() {
  // Example CSV content
  const rows = [
    ["Student Name", "Alex Johnson"],
    ["Student ID", "STU2024001"],
    ["Program", "B.Sc. Computer Science"],
    ["Academic Year", "2024-2025"],
    [],
    ["Course Code", "Course Name", "Credits", "Grade"],
    ["MATH301", "Advanced Mathematics", "3", "A-"],
    ["CS101", "Computer Science Fundamentals", "4", "A"],
    ["ENG201", "English Literature", "3", "B+"],
    ["PHY150", "Physics Laboratory", "2", "A-"],
  ];

  const csv = rows
    .map((row) => row.map((cell) => (typeof cell === "string" && cell.includes(",") ? `"${cell}"` : `${cell ?? ""}`)).join(","))
    .join("\r\n");

  const filename = `transcript_${Date.now()}.csv`;

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename=${filename}`,
      "Cache-Control": "no-store",
    },
  });
}
