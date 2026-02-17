"use client";
import { useSelector, useDispatch } from "react-redux";
import { incrementByAmount } from "@/redux/slice/counterSlice";
import PrimaryButton from "@/components/PrimaryButton";

export default function Home() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  console.log(count);
  return (
    <div>
      student
      <PrimaryButton text="test" />
    </div>
  );
}
