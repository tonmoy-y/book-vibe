const getFromLocalDB = (storedBooks) => {
  const allReadList = localStorage.getItem(storedBooks);
  if (allReadList) return JSON.parse(allReadList);
  return [];
}

const addToLocalDB = (storedBooks , book) => {
  const allBooks = getFromLocalDB(storedBooks);
  const isExists = allBooks.find(bk => bk.bookId === book);
  if (!isExists) {
    allBooks.push({ bookId: book });
    localStorage.setItem(storedBooks, JSON.stringify(allBooks));
  }
}

export { getFromLocalDB, addToLocalDB }