"use client";

import React, { useState } from "react";
import { getProxiedImageUrl } from "@/utils/imageUrl";

export default function FertilizerCard({ fertilizer, isAdmin, onDelete, onEdit }) {
  const [imgFailed, setImgFailed] = useState(false);
  const imageSrc = getProxiedImageUrl(fertilizer.image);

  return (
    <div className="glass-modern rounded-3xl overflow-hidden group hover:-translate-y-3 transition-all duration-500 flex flex-col h-full border border-green-200/50 dark:border-green-800/50 hover:shadow-[0_20px_40px_-15px_rgba(34,197,94,0.3)]">
      <div className="relative w-full h-56 bg-green-100 dark:bg-green-900 overflow-hidden">
        {imageSrc && !imgFailed ? (
          <img
            src={imageSrc}
            alt={fertilizer.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
          />
        ) : (
          <div className="flex flex-col items-center justify-center w-full h-full text-green-700 dark:text-green-300">
            <span className="text-4xl mb-2 opacity-50">🌱</span>
            <span className="text-sm font-medium opacity-70">No Image</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <div className="p-5 sm:p-6 flex flex-col flex-grow bg-transparent">
        <div className="flex justify-between items-start mb-3 sm:mb-4">
          <h3 className="text-xl sm:text-2xl font-extrabold text-green-900 dark:text-green-50 tracking-tight flex-1 pr-2 sm:pr-4">
            {fertilizer.name}
          </h3>
        </div>
        <p className="text-sm sm:text-base text-green-800/80 dark:text-green-200/80 flex-grow mb-5 sm:mb-6 font-medium leading-relaxed">
          {fertilizer.description}
        </p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-green-200 dark:border-green-800">
          <div className="flex items-center gap-3">
            {/* Price removed as requested */}
            <div className="flex items-center gap-1 bg-green-100 dark:bg-green-900/50 px-2 py-0.5 rounded-md">
              <span className="text-yellow-500 text-sm">★</span>
              <span className="text-xs font-bold text-green-900 dark:text-green-100">{fertilizer.rating}</span>
            </div>
          </div>
          {isAdmin && (
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(fertilizer)}
                className="text-blue-500 hover:text-blue-100 font-bold text-xs uppercase tracking-wider px-4 py-2 hover:bg-blue-500 rounded-full transition-all border border-blue-500 hover:border-transparent"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(fertilizer.id)}
                className="text-red-500 hover:text-red-100 font-bold text-xs uppercase tracking-wider px-4 py-2 hover:bg-red-500 rounded-full transition-all border border-red-500 hover:border-transparent"
              >
                Remove
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
