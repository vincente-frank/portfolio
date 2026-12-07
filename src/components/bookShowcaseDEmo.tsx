import BooksShowcase from "./ui/books-showcase"


const DEMO_BOOKS = [
  {
    id: "book1",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    year: "2020",
    stars: 5,
    desc: "Timeless lessons on wealth, greed, and happiness.",
    spineBg: "#1e1e1e",
    spineInk: "#ffffff",
    spineFont: "700 42px Georgia",
    backBg: "#1e1e1e",
    backInk: "255,255,255",
    edge: "#e0d6c8"
  }
];



const BookShowCaseDEmo = () => {

  return (

    <div>

        <BooksShowcase
        books={DEMO_BOOKS} heroTitle="Books"
        navTitle="Bestsellers"
        className="min-h-0"/>

    </div>

  )

}

export default BookShowCaseDEmo

