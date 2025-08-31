import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface CustomSelectProps {
    options: string[];
    value: string;
    onChange: (value: string) => void;
    width?: string;
    bgColor?: string;
    textColor?: string;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
    options,
    value,
    onChange,
    width = "w-full",
    bgColor = "bg-[#FFFFFF]",
    textColor = "[#737373]",
}) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={`relative inline-block ${width}`}>
            {/* Select Button */}
            <button
                type="button"
                className={`flex items-center justify-between p-3 border border-[#00000033] rounded-lg ${bgColor} cursor-pointer w-full`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className={`${textColor}`}>{value}</span>
                <ChevronDown className="w-4 h-4" />
            </button>

            {/* Dropdown Options */}
            {isOpen && (
                <ul
                    className="absolute w-full mt-1 border bg-white text-black text-sm rounded-md shadow-lg z-50"
                    onClick={() => setIsOpen(false)} // Close dropdown on select
                >
                    {options.map((option) => (
                        <li
                            key={option}
                            className="p-2 hover:bg-[#E4E4E4] border-b cursor-pointer"
                            onClick={() => onChange(option)}
                        >
                            {option}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default CustomSelect;
