"use client";
import { useState, FormEvent, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "../ui/Button";
import nhs from "../../public/images/nhslogo.svg";
import Image from "next/image";

interface SeachProps {
  text: string;
  icon: boolean;
}

const SeachData: SeachProps[] = [
  {
    text: "Acid Reflux & Heartburn",
    icon: false,
  },
  {
    text: "Athlete's Foot",
    icon: false,
  },
  {
    text: "Azelaic Acid",
    icon: false,
  },
  {
    text: "Sore Throat",
    icon: true,
  },
];

export function HeroSection() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const searchContanerRef = useRef<HTMLDivElement>(null);

  const filteredData = SeachData.filter((item) =>
    item.text.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        searchContanerRef.current &&
        !searchContanerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setIsOpen(false);
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  const handleSelectItem = (text: string) => {
    setQuery(text);
    setIsOpen(false);
  };

  return (
    <section className="relative z-20 pb-14 pt-10 md:pt-14">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-extrabold leading-[1.1] text-brand-teal sm:text-6xl">
            Manage Your <br />
            <span className="text-primary">Health</span> with Ease.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm text-gray-800 sm:text-base">
            From common ailments to daily medications, our pharmacists provide
            professional guidance and prescriptions delivered safely to you.
          </p>

          
          <div
            ref={searchContanerRef}
            className="relative mx-auto mt-7 max-w-[566px]"
          >
            <form
              onSubmit={handleSearch}
              className="flex w-full items-center rounded-full bg-white p-1.5 shadow-md"
            >
              <input
                type="text"
                value={query}
                onFocus={() => setIsOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIsOpen(true);
                }}
                placeholder="What condition are you looking for?"
                className="w-full bg-transparent px-4 text-sm text-gray-700 outline-none placeholder:text-gray-400"
              />
              <Button type="submit" className="px-6">
                Search
              </Button>
            </form>

            {isOpen && (
            
              <div className="absolute left-0 right-0 top-full z-30 mt-3 bg-white w-full max-w-[566px] p-[20px] flex gap-[10px] rounded-[10px] shadow-md text-left">
                <div className="flex flex-col w-full gap-[8px]">
                  
                  {filteredData.length > 0 ? (
                    filteredData.map((item) => (
                      <div
                        key={item.text}
                        onClick={() => handleSelectItem(item.text)}
                        className="py-[12px] border-b border-light-gray last:border-none w-full flex items-center justify-between cursor-pointer hover:bg-gray-50 px-2 rounded"
                      >
                        <p className="font-[400] text-dark-gray text-[16px]">
                          {item.text}
                        </p>
                        {item.icon && <Image alt="NHS" src={nhs} />}
                      </div>
                    ))
                  ) : (
                    <p className="py-2 px-2 text-sm text-gray-400">
                      No matching conditions found
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
