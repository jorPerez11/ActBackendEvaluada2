const logoutController = {};
 
logoutController.logout = async (req, res) => {
  res.clearCookie("authcookie");
 
  return res.status(200).json({ message: "Sesión cerrada" });
};
 
export default logoutController;