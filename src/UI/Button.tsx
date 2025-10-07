import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

import CancelIcon from '@UI/CancelIcon';
import RestartIcon from '@UI/RestartIcon';


interface ButtonProps {
  label: string;
  icon?: "cancel" | "restart" | "none";
  className?: string;
  [key: string]: ReactNode | boolean | string | (()=>void)
}


const Button = ({ label, icon, className, ...props } : ButtonProps ) => {

  return (
    <button className={twMerge('font-bold border-primary border-2 rounded-full px-4 py-3 bg-primary text-white w-40 cursor-pointer hover:bg-white hover:text-primary hover:**:fill-primary', className)} {...props}>

      <div className="flex flex-row gap-x-2 justify-center items-center">
        {label}

      {
        (icon === "cancel") && (
          <CancelIcon className="w-8" />
        )
      }
      {
        (icon === "restart") && (
          <RestartIcon className="w-8" />
        )
      }
    
      </div>
      
    </button>
  )
}

export default Button;