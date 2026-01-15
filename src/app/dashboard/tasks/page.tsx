"use client";
import { useState } from "react";
import Modal from "./components/modal";

export default function Tasks() {
  const [modal, setModal] = useState(true);

  const toggleModal = () => setModal((modal) => !modal);

  return (
    <div>
      {" "}
      1234
      {modal ? <Modal modal={modal} toggleModal={toggleModal} /> : <div />}
    </div>
  );
}
