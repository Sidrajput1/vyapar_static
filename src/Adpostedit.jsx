import React, { useCallback, useMemo, useRef } from 'react';
import { Editor, Node, Transforms, createEditor } from 'slate';
import { withHistory } from 'slate-history';
import { Editable, Slate, useSlate, withReact } from 'slate-react';
import { Button, Icon, Toolbar } from './component/components';
import isHotkey from 'is-hotkey';
import { Save, X } from 'lucide-react';
import axios from 'axios';

const HOTKEYS = {
    'mod+b': 'bold',
    'mod+i': 'italic',
    'mod+u': 'underline',
    'mod+`': 'code',
}
const LIST_TYPES = ['numbered-list', 'bulleted-list']
const TEXT_ALIGN_TYPES = ['left', 'center', 'right', 'justify']

const Adminpostedit = () => {
    const renderElement = useCallback(props => <Element {...props} />, [])
    const renderLeaf = useCallback(props => <Leaf {...props} />, [])
    const editor = useMemo(() => withHistory(withReact(createEditor())), [])
    const titleRef = useRef(null);
    const contentRef = useRef(null);
    const handleSave = () => {
        const title = titleRef?.current?.value;
        const content = editor.children;
        axios.post('/api/blog', { title, content })
            .then(response => {
                console.log(response.data);
            })
            .catch(error => {
                console.error(error);
            });
    }
    return (
        <>
            <section className='section'>
                <div className="container">
                    <div className='columns'>
                        <div className='column'>
                            <h1 className='title has-text-white m-5 is-uppercase'>
                                Blog Post Editor
                            </h1>
                        </div>
                    </div>
                    <div className='columns'>
                        <div className='column'>
                            <div className='field'>
                                <label className='label has-text-white has-text-left title'>Title *</label>
                                <div className='control'>
                                    <input ref={titleRef} className='input' type='text' placeholder='Title' />
                                </div>
                            </div>
                        </div>
                    </div>
                    <Slate editor={editor} initialValue={initialValue}>
                        <Toolbar style={{ backgroundColor: '#eeeeee', color: 'black' }}>
                            <MarkButton format="bold" icon="format_bold" />
                            <MarkButton format="italic" icon="format_italic" />
                            <MarkButton format="underline" icon="format_underlined" />
                            <MarkButton format="code" icon="code" />
                            <BlockButton format="heading-one" icon="looks_one" />
                            <BlockButton format="heading-two" icon="looks_two" />
                            <BlockButton format="block-quote" icon="format_quote" />
                            <BlockButton format="numbered-list" icon="format_list_numbered" />
                            <BlockButton format="bulleted-list" icon="format_list_bulleted" />
                            <BlockButton format="left" icon="format_align_left" />
                            <BlockButton format="center" icon="format_align_center" />
                            <BlockButton format="right" icon="format_align_right" />
                            <BlockButton format="justify" icon="format_align_justify" />
                        </Toolbar>
                        <Editable
                            renderElement={renderElement}
                            renderLeaf={renderLeaf}
                            placeholder="Enter some rich text…"
                            spellCheck
                            autoFocus
                            onKeyDown={event => {
                                for (const hotkey in HOTKEYS) {
                                    if (isHotkey(hotkey, event)) {
                                        event.preventDefault()
                                        const mark = HOTKEYS[hotkey]
                                        toggleMark(editor, mark)
                                    }
                                }
                            }}
                            style={{
                                width: '100%',
                                height: '80vh',
                                backgroundColor: '#fff',
                                border: '1px solid #ccc',
                                padding: '10px',
                                overflowY: 'auto' // important for scroll
                            }}
                        />
                    </Slate>
                    <div className='columns'>
                        <div className='column has-text-left pl-2 pt-5'>
                            <div className='buttons'>
                                <button onClick={handleSave} className='button is-primary'>
                                    <Save />
                                    Save
                                </button>
                                <button className='button is-primary'>
                                    <X />
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
const toggleBlock = (editor, format) => {
    const isActive = isBlockActive(
        editor,
        format,
        isAlignType(format) ? 'align' : 'type'
    )
    const isList = isListType(format)
    Transforms.unwrapNodes(editor, {
        match: n => Node.isElement(n) && isListType(n.type) && !isAlignType(format),
        split: true,
    })
    let newProperties
    if (isAlignType(format)) {
        newProperties = {
            align: isActive ? undefined : format,
        }
    } else {
        newProperties = {
            type: isActive ? 'paragraph' : isList ? 'list-item' : format,
        }
    }
    Transforms.setNodes(editor, newProperties)
    if (!isActive && isList) {
        const block = { type: format, children: [] }
        Transforms.wrapNodes(editor, block)
    }
}
const toggleMark = (editor, format) => {
    const isActive = isMarkActive(editor, format)
    if (isActive) {
        Editor.removeMark(editor, format)
    } else {
        Editor.addMark(editor, format, true)
    }
}
const isBlockActive = (editor, format, blockType = 'type') => {
    const { selection } = editor
    if (!selection) return false
    const [match] = Array.from(
        Editor.nodes(editor, {
            at: Editor.unhangRange(editor, selection),
            match: n => {
                if (Node.isElement(n)) {
                    if (blockType === 'align' && isAlignElement(n)) {
                        return n.align === format
                    }
                    return n.type === format
                }
                return false
            },
        })
    )
    return !!match
}
const isMarkActive = (editor, format) => {
    const marks = Editor.marks(editor)
    return marks ? marks[format] === true : false
}
const Element = ({ attributes, children, element }) => {
    const style = { textAlign: 'left' }
    if (isAlignElement(element)) {
        style.textAlign = element.align
    }

    switch (element.type) {
        case 'block-quote':
            return (
                <blockquote style={style} {...attributes}>
                    {children}
                </blockquote>
            )
        case 'bulleted-list':
            return (
                <ul style={style} {...attributes}>
                    {children}
                </ul>
            )
        case 'heading-one':
            return (
                <h1 style={style} {...attributes}>
                    {children}
                </h1>
            )
        case 'heading-two':
            return (
                <h2 style={style} {...attributes}>
                    {children}
                </h2>
            )
        case 'list-item':
            return (
                <li style={style} {...attributes}>
                    {children}
                </li>
            )
        case 'numbered-list':
            return (
                <ol style={style} {...attributes}>
                    {children}
                </ol>
            )
        default:
            return (
                <p style={style} {...attributes}>
                    {children}
                </p>
            )
    }
}
const Leaf = ({ attributes, children, leaf }) => {
    if (leaf.bold) {
        children = <strong>{children}</strong>
    }
    if (leaf.code) {
        children = <code>{children}</code>
    }
    if (leaf.italic) {
        children = <em>{children}</em>
    }
    if (leaf.underline) {
        children = <u>{children}</u>
    }
    return <span {...attributes}>{children}</span>
}
const BlockButton = ({ format, icon }) => {
    const editor = useSlate()
    return (
        <Button
            active={isBlockActive(
                editor,
                format,
                isAlignType(format) ? 'align' : 'type'
            )}
            onPointerDown={event => event.preventDefault()}
            onClick={() => toggleBlock(editor, format)}
            data-test-id={`block-button-${format}`}
        >
            <Icon>{icon}</Icon>
        </Button>
    )
}
const MarkButton = ({ format, icon }) => {
    const editor = useSlate()
    return (
        <Button
            active={isMarkActive(editor, format)}
            onPointerDown={event => event.preventDefault()}
            onClick={() => toggleMark(editor, format)}
        >
            <Icon>{icon}</Icon>
        </Button>
    )
}
const isAlignType = format => {
    return TEXT_ALIGN_TYPES.includes(format)
}
const isListType = format => {
    return LIST_TYPES.includes(format)
}
const isAlignElement = element => {
    return 'align' in element
}

const initialValue = [
    {
        type: 'paragraph',
        children: [
            { text: 'New Post' },
        ],
    },
    {
        type: 'paragraph',
        children: [
            {
                text: "You can do things here .. ",
            },
        ],
    },
]
export default Adminpostedit;