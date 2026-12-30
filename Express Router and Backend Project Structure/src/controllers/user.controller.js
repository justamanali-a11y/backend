
export function getUser(req, res) {

  // Get user ID from URL
  const { id } = req.params;

  res.status(200).json({
    success: true,
    data: {
      id: id,
      name: "nishant",
      email: "nishant@example.com",
      age: 24,
    },
  });
}


export function getUsers(req, res) {}

export function createUser(req, res) {}

export function updateUser(req, res) {}

export function deleteUser(req, res) {}

export function blockUser(req, res) {}