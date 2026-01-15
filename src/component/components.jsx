import React, { forwardRef } from 'react';

export const Button = forwardRef(
    ({ className, active, reversed, ...props }, ref) => (
        <span
            {...props}
            ref={ref}
            style={{
                cursor: 'pointer',
                color: reversed
                    ? active
                        ? 'white'
                        : '#aaa'
                    : active
                        ? 'black'
                        : '#ccc',
                margin: '0 10px'
            }}
        />
    )
);

export const EditorValue = forwardRef(
    ({ className, value, ...props }, ref) => {
        const textLines = value.document.nodes
            .map(node => node.text)
            .toArray()
            .join('\n');
        return (
            <div
                ref={ref}
                {...props}
                className={className}
                style={{
                    margin: '30px -20px 0'
                }}
            >
                <div
                    style={{
                        fontSize: '14px',
                        padding: '5px 20px',
                        color: '#404040',
                        borderTop: '2px solid #eeeeee',
                        background: '#f8f8f8'
                    }}
                >
                    Slate's value as text
                </div>
                <div
                    style={{
                        color: '#404040',
                        font: '12px monospace',
                        whiteSpace: 'pre-wrap',
                        padding: '10px 20px',
                        div: {
                            margin: '0 0 0.5em'
                        }
                    }}
                >
                    {textLines}
                </div>
            </div>
        );
    }
);

export const Icon = forwardRef(({ className, ...props }, ref) => (
    <span
        {...props}
        ref={ref}
        className={`material-icons ${className}`}
        style={{ fontSize: '18px', verticalAlign: 'text-bottom' }}
    />
));

export const Instruction = forwardRef(({ className, ...props }, ref) => (
    <div
        {...props}
        ref={ref}
        style={{
            whiteSpace: 'pre-wrap',
            margin: '0 -20px 10px',
            padding: '10px 20px',
            fontSize: '14px',
            background: '#f8f8e8'
        }}
    />
));

export const Menu = forwardRef(({ className, style, ...props }, ref) => (
    <div
        {...props}
        ref={ref}
        style={{
            display: 'flex',
            gap: '15px',
            flexWrap: 'wrap',
            alignItems: 'center',
            ...style
        }}
    />
));

export const Toolbar = forwardRef(({ className, style, ...props }, ref) => (
    <Menu
        {...props}
        ref={ref}
        style={{
            position: 'relative',
            padding: '10px 18px',
            borderBottom: '2px solid #eee',
            ...style
        }}
    />
));
