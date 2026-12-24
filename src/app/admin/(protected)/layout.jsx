
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import AdminLayout from "@/components/admin/AdminLayout";

export default async function ProtectedLayout({ children }) {
    const admin = await getAdmin();

    if (!admin) {
        redirect("/admin/login");
    }

    return <AdminLayout>{children}</AdminLayout>;
}
