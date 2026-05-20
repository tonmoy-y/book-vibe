import React, {  useState } from 'react';
import { Tab, TabList, Tabs, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListedReadList from '../../components/listedBooks/ListedReadList';
import ListedWishList from '../../components/listedBooks/ListedWishList';

import { BookContext } from '../../context/BookProvider';


const Books = () => {


  const [sortingType, setSortingType] = useState("");

    return (
        <div className='container mx-auto my-4 work-sans'>

          <h2 className='text-2xl font-bold text-center mb-8 py-6 bg-gray-100 rounded-lg'>My Books</h2>


    <div className='mx-auto text-center mb-8'>
            <div className="dropdown dropdown-start">
  <div tabIndex={0} role="button" className="btn btn-warning text-white m-1">Sorted By {sortingType}  ⬇️</div>
  <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li onClick={() => setSortingType('pages')}><a>Pages </a></li>
    <li onClick={() => setSortingType('rating')}><a>Rating</a></li>
  </ul>
</div>
    </div>

           <Tabs>
    <TabList>
      <Tab>Read Books</Tab>
      <Tab>Wishlist Books</Tab>
    </TabList>

    <TabPanel>
      <ListedReadList sortingType={sortingType} />
    </TabPanel>
    <TabPanel>
      <ListedWishList sortingType={sortingType} />
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default Books;