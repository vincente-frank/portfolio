import type { CSSProperties } from 'react';

/** team: four team portraits with names, roles and one line each (animation: scene:team) */
export default function Team() {
  return (
    <section id="team" className="tm" data-8b-section="team">
      <h2 className="m-text-2 tm-h">
        <span className="l-a">Four people,</span>
        <span className="l-b">one desk.</span>
      </h2>
      <ul className="tm-row" data-8b-items=":scope > li">
        <li className="tm-card" style={{ '--team-tilt': "-7deg" } as CSSProperties}>
          <div className="tm-photo">
            <img className="m-photo" src="https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cG9ydHJhaXQlMjBwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBsYWluJTIwYmFja2dyb3VuZHxlbnwxfDF8fHwxNzkxMzY1NzEwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="Portrait of Maya Lindqvist" width="1600" height="2400" loading="lazy" />
          </div>
          <h3 className="m-text-4">Maya Lindqvist</h3>
          <p className="m-text-3 tm-role">Founder · chartered accountant</p>
          <p className="m-text">Started Evenkeel in 2009 with two clients and a borrowed desk.</p>
        </li>
        <li className="tm-card" style={{ '--team-tilt': "5deg" } as CSSProperties}>
          <div className="tm-photo">
            <img className="m-photo" src="https://images.unsplash.com/photo-1676989880574-6be39345d345?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cG9ydHJhaXQlMjBtYW4lMjBvZmZpY2UlMjBwbGFpbiUyMGJhY2tncm91bmR8ZW58MXwxfHx8MTc5MTM2NTcxMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" alt="Portrait of Tom Hale" width="1600" height="2400" loading="lazy" />
          </div>
          <h3 className="m-text-4">Tom Hale</h3>
          <p className="m-text-3 tm-role">Payroll</p>
          <p className="m-text">Runs nineteen hundred payslips a month and has never moved a pay day.</p>
        </li>
        <li className="tm-card" style={{ '--team-tilt': "-3deg" } as CSSProperties}>
          <div className="tm-photo">
            <img className="m-photo" src="https://images.unsplash.com/photo-1652226825940-46ad2a55d132?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8b2xkZXIlMjB3b21hbiUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxMzY1Nzk2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="Portrait of Ann Whitcombe" width="1600" height="2400" loading="lazy" />
          </div>
          <h3 className="m-text-4">Ann Whitcombe</h3>
          <p className="m-text-3 tm-role">Tax returns</p>
          <p className="m-text">Thirty years of self-assessment. Still reads every letter from HMRC first.</p>
        </li>
        <li className="tm-card" style={{ '--team-tilt': "8deg" } as CSSProperties}>
          <div className="tm-photo">
            <img className="m-photo" src="https://images.unsplash.com/photo-1770510067230-1059f0776b3a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cG9ydHJhaXQlMjBtYW4lMjBvZmZpY2UlMjBwbGFpbiUyMGJhY2tncm91bmR8ZW58MXwxfHx8MTc5MTM2NTcxMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="Portrait of Sami Rahman" width="1600" height="1969" loading="lazy" />
          </div>
          <h3 className="m-text-4">Sami Rahman</h3>
          <p className="m-text-3 tm-role">Bookkeeping</p>
          <p className="m-text">Matches receipts faster than you can lose them.</p>
        </li>
      </ul>
    </section>
  );
}
