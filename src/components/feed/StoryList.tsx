import React from "react";

type StoryTuple = [string, string];

const stories: StoryTuple[] = [
  ["https://i.ibb.co/3S1hjKR/account1.jpg", "zineb"],
  ["https://i.ibb.co/kD6tj9T/account2.jpg", "ikram"],
  ["https://i.ibb.co/cx69NJL/account3-1.jpg", "amina"],
  ["https://i.ibb.co/Zhc5hHp/account4.jpg", "amal"],
  ["https://i.ibb.co/SPTNbJL/account5.jpg", "amine"],
  ["https://i.ibb.co/nj8pPqZ/account6.jpg", "loy"],
  ["https://i.ibb.co/vkXPdxN/account7.jpg", "loy"],
  ["https://i.ibb.co/7R0Vzp3/account8.jpg", "loy"],
  ["https://i.ibb.co/gvrfhjL/account9.jpg", "loy"],
  ["https://i.ibb.co/j8L7FPY/account10.jpg", "loy"],
  ["https://i.ibb.co/JcXRPht/account11.jpg", "loy"],
  ["https://i.ibb.co/6WvdZS9/account12.jpg", "loy"],
  ["https://i.ibb.co/pJ8thst/account13.jpg", "loy"],
  ["https://i.ibb.co/4M3W996/account14.jpg", "loy"],
  ["https://i.ibb.co/Fzpg5yd/account15.jpg", "loy"],
];

const StoryList: React.FC = () => {
  return (
    <div className="stories">
      <div className="owl-carousel items">
        {stories.map(([img, name], idx) => (
          <div className="item_s" key={idx}>
            <img src={img} alt={name} />
            <p>{name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoryList;
