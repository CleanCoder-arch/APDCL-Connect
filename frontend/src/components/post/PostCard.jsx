<div className="query-card">

    <div className="query-header">

        <div className="employee-info">

            <div className="avatar">

                {post.employee.full_name[0]}

            </div>

            <div>

                <h3>{post.employee.full_name}</h3>

                <span>

                    {post.employee.designation}

                    •

                    {post.employee.department}

                </span>

            </div>

        </div>

        <small>

            {formatDate(post.created_at)}

        </small>

    </div>

    <h2>{post.title}</h2>

    <p>{post.content}</p>

</div>