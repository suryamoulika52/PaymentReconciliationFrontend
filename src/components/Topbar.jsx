function Topbar() {
  return <header className="topbar">
    <div className="global-search"><span>⌕</span><input placeholder="Search transactions..." /></div>
    <div className="topbar-actions"><button className="icon-button" aria-label="Notifications">♧</button><div className="top-user"><div className="top-avatar">PR</div><div><strong>PayRecon Admin</strong><span>ADMIN</span></div><b>⌄</b></div></div>
  </header>;
}
export default Topbar;
