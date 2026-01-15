import React, { useEffect, useRef, useState } from 'react';
import { PenTool } from 'lucide-react';
import { Link } from 'react-router-dom'
import axios from 'axios';
import '../assets/blog.css';

const Blog = () => {
    const [blog, setBlog] = useState(null);

    const serialize = (content) => {
        if (!content) return null;
        try {
            const nodes = typeof content === 'string' ? JSON.parse(content) : content;
            return nodes.map((node, i) => {
                if (!node.children) return null;
                const children = node.children.map((n, j) => {
                    let text = n.text;
                    if (n.bold) text = <strong key={j}>{text}</strong>;
                    if (n.italic) text = <em key={j}>{text}</em>;
                    if (n.underline) text = <u key={j}>{text}</u>;
                    return <span key={j}>{text}</span>;
                });

                switch (node.type) {
                    case 'heading-one': return <h1 key={i}>{children}</h1>;
                    case 'heading-two': return <h2 key={i}>{children}</h2>;
                    case 'block-quote': return <blockquote key={i}>{children}</blockquote>;
                    case 'bulleted-list': return <ul key={i}>{children}</ul>;
                    case 'numbered-list': return <ol key={i}>{children}</ol>;
                    case 'list-item': return <li key={i}>{children}</li>;
                    default: return <p key={i}>{children}</p>;
                }
            });
        } catch (e) {
            console.error(e);
            return <p>{content}</p>;
        }
    };

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const response = await axios.post('/api/posts');
                const result = response.data;
                console.log(result);
                if (result.status && result.data && result.data.length > 0) {
                    setBlog(result.data[0]);
                }
            } catch (error) {
                console.error('Error fetching blog:', error);
            }
        };
        fetchBlog();
    }, []);
    return (
        <section className="section has-background-white">
            <div className="container">
                <div className="columns">
                    <div className="column is-9  has-text-left">
                        <h1 className='title barlow'>{blog?.Title}</h1>
                        <div className='is-5 is-22px is-p barlow has-text-justified mb-4 is-p-shdw'>
                            {serialize(blog?.Content)}
                        </div>
                    </div>
                    <div className="column is-3">
                        <div className='blog-list'>
                            <ul>
                                <li>
                                    <article className="media">
                                        <figure className="media-left">
                                            <p className="image is-32x32 m-2">
                                                <PenTool />
                                            </p>
                                        </figure>
                                        <div className="media-content">
                                            <div className="content">
                                                <p>
                                                    <Link to="/blog">
                                                        <strong>Taxation Services</strong>
                                                        <br />
                                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ornare
                                                        magna eros.
                                                    </Link>
                                                </p>
                                            </div>
                                        </div>
                                        <div className="media-right">
                                        </div>
                                    </article>
                                </li>
                                <li>
                                    <article className="media">
                                        <figure className="media-left">
                                            <p className="image is-32x32 m-2">
                                                <PenTool />
                                            </p>
                                        </figure>
                                        <div className="media-content">
                                            <div className="content">
                                                <p>
                                                    <Link to="/blog">
                                                        <strong>Easy Tax Filing</strong>
                                                        <br />
                                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ornare
                                                        magna eros.
                                                    </Link>
                                                </p>
                                            </div>
                                        </div>
                                        <div className="media-right">
                                        </div>
                                    </article>
                                </li>
                                <li>
                                    <article className="media">
                                        <figure className="media-left">
                                            <p className="image is-32x32 m-2">
                                                <PenTool />
                                            </p>
                                        </figure>
                                        <div className="media-content">
                                            <div className="content">
                                                <p>
                                                    <Link to="/blog">
                                                        <strong>GST Made Simple</strong>
                                                        <br />
                                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ornare
                                                        magna eros.
                                                    </Link>
                                                </p>
                                            </div>
                                        </div>
                                        <div className="media-right">
                                        </div>
                                    </article>
                                </li>
                                <li>
                                    <article className="media">
                                        <figure className="media-left">
                                            <p className="image is-32x32 m-2">
                                                <PenTool />
                                            </p>
                                        </figure>
                                        <div className="media-content">
                                            <div className="content">
                                                <p>
                                                    <Link to="/blog">
                                                        <strong>Quick ITR Filing</strong>
                                                        <br />
                                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ornare
                                                        magna eros.
                                                    </Link>
                                                </p>
                                            </div>
                                        </div>
                                        <div className="media-right">
                                        </div>
                                    </article>
                                </li>
                                <li>
                                    <article className="media">
                                        <figure className="media-left">
                                            <p className="image is-32x32 m-2">
                                                <PenTool />
                                            </p>
                                        </figure>
                                        <div className="media-content">
                                            <div className="content">
                                                <p>
                                                    <Link to="/blog">
                                                        <strong>Simplify Your Taxes</strong>
                                                        <br />
                                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin ornare
                                                        magna eros.
                                                    </Link>
                                                </p>
                                            </div>
                                        </div>
                                        <div className="media-right">
                                        </div>
                                    </article>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default Blog;