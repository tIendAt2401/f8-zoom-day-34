function CommentLoader(){
    return (
        <div className="cmt-loader">
            <span className="cmt-loader__icon">
                <span className="cmt-dot"></span>
                <span className="cmt-dot"></span>
                <span className="cmt-dot"></span>
            </span>
            <span className="cmt-loader__text">Loading comments…</span>
        </div>
    )
}
function CommentForm({form, handleInputChange, handleSubmit}){
    return (
        <form  className="comment-form" onSubmit={handleSubmit}>
            <input 
                value={form.name}
                type="text"
                name="name"
                onChange={handleInputChange}
                
                placeholder="Your name"
                required
            />
            <input 
                value={form.email}
                type="email"
                name="email"
                onChange={handleInputChange}
                
                placeholder="Your email"
                required
            />
            <textarea 
                value={form.body}
                type="text"
                name="body"
                onChange={handleInputChange}
                
                placeholder="Your body"
                required
            />
            <button type="submit">Send comment</button>
        </form>
    )
}
function CommentItem({ comment }){
    return (
        <div className="comment">
            <img src={`https://ui-avatars.com/api/?name=${comment.name}&background=random`} alt="Avatar" className="comment__avatar" />
            <div className="comment__body">
                <div className="comment__header">
                    <div>
                        <div className="comment__author">{comment.name}</div>
                        <div className="comment__email">{comment.email}</div>
                    </div>
                    <div className="comment__time">2h ago</div>
                </div>
                <div className="comment__body">{comment.body}</div>
            </div>
        </div>
    )
}
let uniqueID=5;
function CommentApp(){
    const [form, setForm]= React.useState({name:"", email: "", body: ""});
    const [comments, setComments]= React.useState([]);
    const [isLoading, setIsLoading] = React.useState(true);
    React.useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/comments?postId=1')
        .then((res) => res.json())
        .then((comments) => {
            setComments(comments);
            setIsLoading(false);
        })
    }, [])
    const handleInputChange =(e) => {
        const { name, value} =e.target;
        setForm({...form, [name] : value});
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        const inValid = Object.values(form).every((value) => value.trim());
        if(!inValid) return;
        setComments([...comments, {postId:1,id: ++uniqueID, ...form}]);
        setForm({name:"", email: "", body: ""});
    }
    return (
        <div className="container">
            <h1>Start Comment</h1>
            <CommentForm
                form={form}
                handleInputChange={handleInputChange}
                handleSubmit={handleSubmit}
            />
            {isLoading && <CommentLoader/>}
            <div className="comments">
                {
                    comments.map((comment)=> (
                        <CommentItem
                            key={comment.id}
                            comment={comment}
                        />
                    ))
                }
            </div>
        </div>
    )
}
const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<CommentApp/>)