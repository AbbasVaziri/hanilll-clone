import ProtectedRoute from "@/components/Auth/ProtectedRoute";

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return <ProtectedRoute>{children}</ProtectedRoute>;
};

export default Layout;
