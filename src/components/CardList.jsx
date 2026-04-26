// src/components/CardList.jsx
import React, { useState, useEffect } from 'react';
import Card from './Card';
import Button from './Button';
import Search from './Search';

const CardList = ({ data }) => {
  const limit = 10;

  // pagination + filtering state
  const [offset, setOffset] = useState(0);
  const [filteredData, setFilteredData] = useState(data);
  const [products, setProducts] = useState(data.slice(0, limit));

  // update products whenever offset or filteredData changes
  useEffect(() => {
    setProducts(filteredData.slice(offset, offset + limit));
  }, [offset, filteredData]);

  // single pagination handler
  const handlePageChange = (direction) => {
    setOffset((prev) => prev + direction * limit);
  };

  // filter by tags
  const filterTags = (searchTerm) => {
    const term = searchTerm.toLowerCase().trim();

    if (!term) {
      setFilteredData(data);
      setOffset(0);
      return;
    }

    const filtered = data.filter((product) =>
      product.tags.some((tag) => tag.toLowerCase().includes(term))
    );

    setFilteredData(filtered);
    setOffset(0);
  };

  // disable buttons at boundaries
  const isPreviousDisabled = offset === 0;
  const isNextDisabled = offset + limit >= filteredData.length;

  return (
    <div className="cf pa2">

      {/* Search bar */}
      <div className="mt2 mb2">
        <Search handleSearch={filterTags} />
      </div>

      {/* Cards */}
      <div className="mt2 mb2">
        {products.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center pa4">
        <Button
          text="Previous"
          handleClick={() => handlePageChange(-1)}
          disabled={isPreviousDisabled}
        />
        <Button
          text="Next"
          handleClick={() => handlePageChange(1)}
          disabled={isNextDisabled}
        />
      </div>

    </div>
  );
};

export default CardList;




