import type { CSSProperties } from 'react';

/** clients: turning 3D sphere of 28 client cards (names and photos) between the two halves of the title (animation: scene:clients) */
export default function Clients() {
  return (
    <section id="clients" className="cl" data-8b-section="clients">
      <div className="cl-stage">
        <h2 className="m-text-2 cl-title"><span className="cl-half cl-half--a">Clients</span> <span className="cl-half cl-half--b">since 2009</span></h2>
        <ul className="cl-globe" data-8b-items=":scope > li" aria-label="Some of the businesses whose books we keep">
          <li className="cl-card" style={{ '--lat': "74.6deg", '--lon': "0.0deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Hollis &amp; Daughter</span>
              <span className="m-text-3 cl-trade">Bakers</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "63.2deg", '--lon': "137.5deg" } as CSSProperties}>
            <div className="cl-face">
              <img className="m-photo" src="https://images.unsplash.com/photo-1591538519435-4578c3ba26d6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YmFrZXJ5JTIwc3RvcmVmcm9udHxlbnwxfDJ8fHwxNzkxMzY1NzEwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=130&amp;q=60" alt="Pastries on the counter of a client bakery" width="1600" height="1491" loading="lazy" />
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "55.2deg", '--lon': "275.0deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Marlow Cycles</span>
              <span className="m-text-3 cl-trade">Bike repairs</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "48.6deg", '--lon': "52.5deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Fern Street Flowers</span>
              <span className="m-text-3 cl-trade">Florist</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "42.7deg", '--lon': "190.0deg" } as CSSProperties}>
            <div className="cl-face">
              <img className="m-photo" src="https://images.unsplash.com/photo-1593702295094-aea22597af65?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGJhcmJlciUyMHNob3B8ZW58MXwwfHx8MTc5MTM2NTcyM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=130&amp;q=60" alt="A barber at work in a client's shop" width="1600" height="1067" loading="lazy" />
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "37.4deg", '--lon': "327.5deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Quayside Barbers</span>
              <span className="m-text-3 cl-trade">Barbers</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "32.4deg", '--lon': "105.0deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Kiln Lane Pottery</span>
              <span className="m-text-3 cl-trade">Ceramics studio</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "27.7deg", '--lon': "242.6deg" } as CSSProperties}>
            <div className="cl-face">
              <img className="m-photo" src="https://images.unsplash.com/photo-1673201229733-69d19c5c4a87?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dGFpbG9yJTIwd29ya3Nob3B8ZW58MXwwfHx8MTc5MTM2NTcyM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="A tailor sewing at her machine" width="1600" height="1067" loading="lazy" />
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "23.1deg", '--lon': "20.1deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Albion Books</span>
              <span className="m-text-3 cl-trade">Bookshop</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "18.7deg", '--lon': "157.6deg" } as CSSProperties}>
            <div className="cl-face">
              <img className="m-photo" src="https://images.unsplash.com/photo-1779694540389-2e150caf6590?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZmxvcmlzdCUyMHNob3B8ZW58MXwyfHx8MTc5MTM2NTcxMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=120&amp;q=60" alt="Bouquets for sale at a florist's stall" width="1600" height="1600" loading="lazy" />
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "14.5deg", '--lon': "295.1deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Second Shot</span>
              <span className="m-text-3 cl-trade">Coffee</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "10.3deg", '--lon': "72.6deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Redland Motors</span>
              <span className="m-text-3 cl-trade">Garage</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "6.2deg", '--lon': "210.1deg" } as CSSProperties}>
            <div className="cl-face">
              <img className="m-photo" src="https://images.unsplash.com/photo-1627881032258-599944eab8a1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YmljeWNsZSUyMHJlcGFpciUyMHdvcmtzaG9wfGVufDF8Mnx8fDE3OTEzNjU3MTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=110&amp;q=60" alt="A bicycle wheel in a repair workshop" width="1600" height="1734" loading="lazy" />
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "2.0deg", '--lon': "347.6deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Pressed</span>
              <span className="m-text-3 cl-trade">Dry cleaning</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "-2.0deg", '--lon': "125.1deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Northfield Hardware</span>
              <span className="m-text-3 cl-trade">Hardware</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "-6.2deg", '--lon': "262.6deg" } as CSSProperties}>
            <div className="cl-face">
              <img className="m-photo" src="https://images.unsplash.com/photo-1760018861921-43af85ea6c4f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cG90dGVyeSUyMHN0dWRpb3xlbnwxfDB8fHwxNzkxMzY1NzIzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=170&amp;q=60" alt="Hands shaping clay on a potter's wheel" width="1600" height="1067" loading="lazy" />
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "-10.3deg", '--lon': "40.1deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Totterdown Physio</span>
              <span className="m-text-3 cl-trade">Physiotherapy</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "-14.5deg", '--lon': "177.6deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Cole &amp; Pike</span>
              <span className="m-text-3 cl-trade">Joinery</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "-18.7deg", '--lon': "315.1deg" } as CSSProperties}>
            <div className="cl-face">
              <img className="m-photo" src="https://images.unsplash.com/photo-1633420840567-d5c4cbdffe57?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29mZmVlJTIwc2hvcCUyMGNvdW50ZXJ8ZW58MXwwfHx8MTc5MTM2NTcyM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="A barista pouring milk into a cup" width="1600" height="1061" loading="lazy" />
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "-23.1deg", '--lon': "92.7deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Harbour Yoga</span>
              <span className="m-text-3 cl-trade">Yoga studio</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "-27.7deg", '--lon': "230.2deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Little Wren</span>
              <span className="m-text-3 cl-trade">Nursery</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "-32.4deg", '--lon': "7.7deg" } as CSSProperties}>
            <div className="cl-face">
              <img className="m-photo" src="https://images.unsplash.com/photo-1630147351247-8d7b39d7e681?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Ym9va3Nob3AlMjBpbnRlcmlvcnxlbnwxfDB8fHwxNzkxMzY1NzIzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=190&amp;q=60" alt="Shelves of an independent bookshop" width="1600" height="1200" loading="lazy" />
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "-37.4deg", '--lon': "145.2deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Halfpenny Deli</span>
              <span className="m-text-3 cl-trade">Delicatessen</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "-42.7deg", '--lon': "282.7deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Linden Opticians</span>
              <span className="m-text-3 cl-trade">Opticians</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "-48.6deg", '--lon': "60.2deg" } as CSSProperties}>
            <div className="cl-face">
              <img className="m-photo" src="https://images.unsplash.com/photo-1676018366904-c083ed678e60?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2FyJTIwbWVjaGFuaWMlMjBnYXJhZ2V8ZW58MXwwfHx8MTc5MTM2NTcyM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=170&amp;q=60" alt="A mechanic working in a small garage" width="1600" height="1067" loading="lazy" />
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "-55.2deg", '--lon': "197.7deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Gable Roofing</span>
              <span className="m-text-3 cl-trade">Roofers</span>
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "-63.2deg", '--lon': "335.2deg" } as CSSProperties}>
            <div className="cl-face">
              <img className="m-photo" src="https://images.unsplash.com/photo-1788905761561-d47d8df41edf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c21hbGwlMjBzaG9wJTIwb3duZXIlMjBjb3VudGVyfGVufDF8Mnx8fDE3OTEzNjU3MTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=140&amp;q=60" alt="A customer at the counter of a dry cleaner" width="1600" height="1600" loading="lazy" />
            </div>
          </li>
          <li className="cl-card" style={{ '--lat': "-74.6deg", '--lon': "112.7deg" } as CSSProperties}>
            <div className="cl-face m-surface">
              <span className="m-text-3">Southville Vets</span>
              <span className="m-text-3 cl-trade">Vets</span>
            </div>
          </li>
        </ul>
        <p className="m-text-3 cl-note">340 businesses. Twenty-eight of them are here.</p>
      </div>
    </section>
  );
}
