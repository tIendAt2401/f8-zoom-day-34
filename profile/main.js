
function SkeletonItem() {
    return (
        <div className="row sk-row">
            <div className="label skeleton"></div>
            <div className="value skeleton"></div>
        </div>
    )
}
function Skeleton() {
    const items = [...Array(7)];
    return (
        <div className="profile cart__skeketon">
            <div className="header">
                <div className="avatar skeleton"></div>
                <div className="skeleton sk-title"></div>
            </div>
            <div className="rows">
                {items.map((_, index) => (
                    <SkeletonItem key={index} />
                ))}
            </div>
            <div className="shimmer"></div>
        </div>
    )
}
function ProfileDetail({user}){
    return (<div className="profile card__data">
        <div className="header">
            <div className="avatar">
                <img src="./image.png" alt="" className="avatar-img" />
            </div>
            <div className="title">User Info</div>
        </div>
        <div className="rows">
            <div className="row">
                <div className="label">Name</div>
                <div className="value" data-field="name">{user.name}</div>
            </div>
            <div className="row">
                <div className="label">Username</div>
                <div className="value" data-field="username">{user.username}</div>
            </div>
            <div className="row">
                <div className="label">Email</div>
                <div className="value" data-field="email">{user.email}</div>
            </div>
            <div className="row">
                <div className="label">Phone</div>
                <div className="value" data-field="phone">{user.phone}</div>
            </div>
            <div className="row">
                <div className="label">Website</div>
                <div>
                    <a href="hildegard.org" className="link" target="_blank">{user.website}</a>
                </div>
            </div>
            <div className="row">
                <div className="label">Address</div>
                <div className="value" data-field="phone">{`${user.address.street}, ${user.address.city}` }</div>
            </div>
        </div>
    </div>)
}
function ProfileCard(){
    const [user, setUser] = React.useState(null);
    const [isLoading, setLoading]= React.useState(true);
    React.useEffect(
        () => {
            setTimeout(() => {
                fetch('https://jsonplaceholder.typicode.com/users/1')
                .then((res) => res.json())
                .then((user) => {
                setUser(user);
                setLoading(false);
            })
            }, 10000)
        }
    ,[]);
    return (
        <>
            {isLoading && <Skeleton/>}
            {user && <ProfileDetail user = {user}/>}
        </>
    )
}
const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<ProfileCard/>)