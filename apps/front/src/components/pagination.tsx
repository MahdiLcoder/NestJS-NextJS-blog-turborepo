import { calculatePageNumbers } from "@/lib/helpers";
import { cn } from "@/lib/utils";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { ChevronLeftIcon } from "@heroicons/react/20/solid";
import Link from "next/link";

type Props = {
  totalPages: number;
  currentPage: number;
  pageNeighbors?: number;
  className?: string;
};
const Pagination = ({
  totalPages,
  currentPage,
  pageNeighbors = 2,
  className,
}: Props) => {
  //  ... 3 4 5 6 7 ...
  const pageNumbers = calculatePageNumbers({
    pageNeighbors,
    currentPage,
    totalPages,
  });

  return (
    <div className={cn("flex items-center justify-center gap-1.5", className)}>
      {/* previous page button */}
      {currentPage !== 1 && (
        <Link 
          href={`?page=${currentPage - 1}`}
          className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/60 text-slate-600 transition-all duration-200"
        >
          <ChevronLeftIcon className="w-4 h-4" />
        </Link>
      )}

      {pageNumbers.map((page, index) => {
        const isCurrent = currentPage === page;
        const isDots = page === "...";
        
        if (isDots) {
          return (
            <span 
              key={index}
              className="inline-flex items-center justify-center w-9 h-9 text-slate-400 font-medium cursor-default select-none"
            >
              ...
            </span>
          );
        }

        return (
          <Link
            key={index}
            href={`?page=${page}`}
            className={cn(
              "inline-flex items-center justify-center w-9 h-9 text-sm font-bold rounded-xl transition-all duration-200",
              {
                "bg-gradient-to-tr from-sky-500 to-indigo-500 text-white shadow-md shadow-sky-500/10": isCurrent,
                "bg-slate-50 hover:bg-slate-100 border border-slate-200/60 text-slate-600 hover:text-slate-800": !isCurrent,
              }
            )}
          >
            {page}
          </Link>
        );
      })}

      {/* next page button */}
      {currentPage !== totalPages && (
        <Link 
          href={`?page=${currentPage + 1}`}
          className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/60 text-slate-600 transition-all duration-200"
        >
          <ChevronRightIcon className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
};

export default Pagination;
