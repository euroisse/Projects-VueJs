export const users = [
  { id: 1, name: "Alice Dupont", email: "alice@example.com", role: "Admin" },
  { id: 2, name: "Bob Martin", email: "bob@example.com", role: "User" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com", role: "User" },
];

export const files = [
  { id: 1, name: "rapport.pdf", type: "PDF", size: "2MB" },
  { id: 2, name: "presentation.pptx", type: "PowerPoint", size: "5MB" },
  { id: 3, name: "image.png", type: "Image", size: "1MB" },
];

export const stats = {
  totalUsers: users.length,
  totalFiles: files.length,
  monthlyUsers: [5, 10, 20, 30, 60, 80, 120],
  filesTypes: { PDF: 5, Image: 1, PowerPoint: 1 },
};
