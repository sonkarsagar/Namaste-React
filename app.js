const root=React.createElement('div', {id: 'root'})
document.body.render(root)
const parentDiv = React.createElement(
    'div',
    {
        id: 'parent'
    },
    [React.createElement(
        'div1',
        {
            id: 'parentChild'
        },
        [React.createElement(
            'h1',
            {
                id: 'heading1',
            },
            'Hello There 1'
        ),
        React.createElement(
            'h2',
            {
                id: 'heading2',
            },
            'Hello There 2'
        )]
    ),
React.createElement(
        'div2',
        {
            id: 'parentChild'
        },
        [React.createElement(
            'h1',
            {
                id: 'heading1',
            },
            'Hello There 1'
        ),
        React.createElement(
            'h2',
            {
                id: 'heading2',
            },
            'Hello There 2'
        )]
    )]

);

// const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(parentDiv)