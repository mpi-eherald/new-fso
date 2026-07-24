import { useState } from 'react'
import './App.css'

const TicketEntry = (props) => {
  return (
    <>
      {
        props.data.Data.map(entry => (  
          <div className='timeTicket'>
            <h3>{ entry.employeeName } | { entry.employeeCode }</h3>
            <ul className='timeTicketData'>
              <li>Start time: { entry.timeStart }</li>
              <li>End time: { entry.timeEnd }</li>
            </ul>
            <ul className='timeTicketData'>
              <li>Pieces good: { Number(entry.piecesFinished) }</li>
            </ul>
          </div>
        ))
      }
    </>
  )
}

const App = () => {
  let data = {
    Data: [
      {
      employeeCode: 1309,
      employeeName: "Garrison, Shawn",
      jobNumber: "260780-14",
      workCenter: 2001,
      operationNumber: 104,
      stepNumber: 20,
      piecesFinished: 36.0,
      piecesScrapped: 0.0,
      shift: 1,
      timeStart: "09:23",
      timeEnd: "13:37",
      manHours: 1.86665,
      machineHours: 3.7333,
      uniqueID: 1035816,
      ticketDate: "2026-07-21T04:00:00Z",
      overTime: false
      },
      {
      employeeCode: 3113,
      employeeName: "Paddock, Logan",
      jobNumber: "260473-08",
      workCenter: 5400,
      operationNumber: 1,
      stepNumber: 140,
      piecesFinished: 96.0,
      piecesScrapped: 0.0,
      shift: 1,
      timeStart: "11:41",
      timeEnd: "15:30",
      manHours: 3.8167,
      machineHours: 3.8167,
      uniqueID: 1035924,
      ticketDate: "2026-07-21T04:00:00Z",
      overTime: false
      },
    ]
  }

  return (
    <>
      <section id="center">
        <div>
          <h1>Department Effeciencies</h1>
        </div>
      </section>
      <section className='flex-container'>
        <TicketEntry data={data} />
      </section>
      <div className="ticks"></div>
      <section id="spacer"></section>

      <p>made for Magnum Piering, Inc.</p>
    </>
  )
}

export default App
