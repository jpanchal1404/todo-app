import React, { useState } from "react";

export default function SearchBar({ inputSearch, handleSearch }) {
    return (
        <div className="w-fit mx-auto">
            <input
                type="text"
                value={inputSearch}
                onChange={(e) => handleSearch(e.target.value)}
                className="border border-black px-2 py-1 mt-4 rounded w-[288px]"
                placeholder="Search Todo..."
                id="add-todo"
            />
        </div>
    );
}
