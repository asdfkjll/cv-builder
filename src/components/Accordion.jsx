import { useState } from 'react'

function Accordion({ items, panelContent }) {
  const [activeKey, setActivekey] = useState(0)

  return (
    <div className="accordion">
      {
        items.map(i =>
          <Panel isActive={activeKey === i.id} onShow={() => setActiveKey(i.id)}>
            {panelContent}
          </Panel>
        )
      }
    </div>
  )
}

function Panel({ children, title, isActive, onShow }) {
  return (
    isActive ? (
      <>
        <button onClick={onShow} className="panel__btn panel__btn--on">
          {title}
        </button>
        <div className="panel panel--on">
          {children}
        </div>
      </>
    ) : (
      <button onClick={onShow} className="panel__btn panel--off">
        {title}
      </button>
    )
  )
}

export {
  Accordion,
  Panel
}
