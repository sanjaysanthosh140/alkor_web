
import Sidebar from "../components/common/Sidebar";

export default function AdminLayout({children}) {
  return (
    <div style={{display:"flex"}}>
      <Sidebar/>
      <main style={{padding:"1rem", width:"100%"}}>
        {children}
      </main>
    </div>
  );
}
