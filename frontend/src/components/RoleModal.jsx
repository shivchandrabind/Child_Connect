import React from "react";

const RoleModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg text-center space-y-6">
        <h2 className="text-2xl font-bold text-green-700">Select Your Role</h2>
        <div className="flex flex-col gap-4">
          <button
        onClick={onClose}
            className="bg-green-600 text-white py-2 px-6 rounded-full hover:bg-green-700 transition"
          >
            I'm Parent
          </button>
          <button
         
            className="bg-yellow-400 text-green-900 py-2 px-6 rounded-full hover:bg-yellow-500 transition"
          >
            I'm Child
          </button>
          <button
            onClick={onClose}
            className="text-red-500 hover:underline"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleModal;
