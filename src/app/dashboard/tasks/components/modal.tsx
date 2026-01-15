"use client";

import { CloseSquare } from "iconsax-reactjs";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props {
  modal: boolean;
  toggleModal: () => void;
}

export default function Modal({ modal, toggleModal }: Props) {
  const [isOpen, setIsOpen] = useState(modal);

  useEffect(() => {
    setIsOpen(modal);
  }, [modal]);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      toggleModal();
    }, 350);
  };

  return (
    <AnimatePresence onExitComplete={() => {}}>
      {isOpen && (
        <motion.div
          className="absolute inset-0 bg-black/40 flex justify-center items-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="bg-white w-[calc(45vw+5rem)] h-[calc(25vw+5rem)] rounded-[2vw] relative flex flex-col "
            initial={{ y: -300, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -300, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm:pl-10 pl-4 flex flex-col">
              <h1 className="font-lexend font-semibold pt-2 sm:pt-10 text-4xl">
                {" "}
                New Task{" "}
              </h1>
              <span className=" text-2xl text-[#24252C] pb-2 pt-4"> Name </span>
              <input
                className="ml-0 rounded-full mx-auto py-3 pl-4 text-2xl w-9/10 border-2 border-[#5F33E1]
           font-lexend focus:outline-2 focus:outline-[#5F33E1]"
                placeholder="Name"
              />
              <span className="pt-5 text-2xl text-[#24252C]"> Prority </span>

              <div className="flex flex-row gap-4 mt-4 text-2xl">
                <span
                  className="bg-[#FFE9E1] text-[#FF7D53] px-6 py-1 rounded-xl 
                outline-2 outline-transparent outline-offset-[-2px]
                hover:outline-[#FF7D53] transition-all duration-300 ease-in-out cursor-pointer"
                >
                  {" "}
                  High{" "}
                </span>
                <span
                  className="bg-[#EDE8FF] text-[#5F33E1] px-6 py-1 rounded-xl
                outline-2 outline-transparent outline-offset-[-2px]
                hover:outline-[#5F33E1] transition-all duration-300 ease-in-out cursor-pointer"
                >
                  {" "}
                  Medium{" "}
                </span>
                <span
                  className="bg-[#E3F2FF] text-[#0087FF] px-6 py-1 rounded-xl
                outline-2 outline-transparent outline-offset-[-2px]
                hover:outline-[#0087FF] transition-all duration-300 ease-in-out cursor-pointer"
                >
                  {" "}
                  Low{" "}
                </span>
              </div>
              <button className="text-9xl font-bold font-lexend"> </button>
            </div>
            <CloseSquare
              className="absolute top-4 right-4 cursor-pointer z-10"
              size={32}
              onClick={handleClose}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
