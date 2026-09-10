import { StrictMode, useState, Fragment } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { MainBody } from './mainBody'

const root=createRoot(document.getElementById('root'))

export const App = function(){
    return(
        <Fragment>
            <MainBody/>
        </Fragment>
    )
}

root.render(<App/>);