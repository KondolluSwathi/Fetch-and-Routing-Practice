import {Link} from 'react-router-dom'
import './index.css'

const BlogItem = props => {
  const {blogData} = props
  const {imageUrl, title, author, topic, id, avatarUrl} = blogData

  return (
    <div className="blog-item">
      <Link to={`/blogs/${id}`} className="item-link">
        <li className="item-container">
          <img src={imageUrl} alt={title} className="item-image" />
          <div className="item-info">
            <p className="item-topic">{topic}</p>
            <h1 className="item-title">{title}</h1>
            <div className="author-info">
              <img
                src={avatarUrl}
                alt={`avatar ${id}`}
                className="author-image"
              />
              <p className="author-name">{author}</p>
            </div>
          </div>
        </li>
      </Link>
    </div>
  )
}

export default BlogItem
