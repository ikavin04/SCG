"use client";
import { useSelector, useDispatch } from "react-redux";
import { incrementByAmount } from "@/redux/slice/counterSlice";

export default function Home() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  console.log(count);
  return (
    <div>
      student
      <button onClick={() => dispatch(incrementByAmount(20))}>fff</button>
    </div>
  );
}
