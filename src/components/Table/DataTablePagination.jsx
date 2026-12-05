import { ChevronRightIcon } from "@heroicons/react/16/solid"
import { ChevronLeftIcon } from "@heroicons/react/16/solid"
import { useTranslation } from "react-i18next"

export const DataTablePagination = ({pagination,handlerPagination})=>{
    
    const {t}=useTranslation()
    
    return(
    <div className="flex justify-end p-2 gap-2">

    <div className="rounded-md p-2 flex items-center bg-primary hover:bg-primary/80 transition-all duration-200">
        {pagination.current_page??1}
    </div>

    <div className="rounded-md p-2 flex items-center bg-green-100 hover:bg-green-200 transition-all duration-200">
        {t('of')} {pagination.total_pages??1}
    </div>

    <button
        onClick={() => {
    handlerPagination(prev => {
        if (!pagination.prev_page) return prev;

        return {
            ...prev,
            page: Number(pagination.prev_page)
        };
    });
}}
    disabled={pagination.prev_page==null}
        className="rounded-md p-2 flex items-center bg-primary hover:bg-primary/80 hover:shadow-md active:scale-95 transition-all duration-200 cursor-pointer"
    >
        <ChevronLeftIcon className="h-7 w-7 text-black" />
    </button>

    <button
    
    onClick={() => {
    handlerPagination(prev => {
        if (!pagination.next_page) return prev;

        return {
            ...prev,
            page: Number(pagination.next_page)
        };
    });
}}


        disabled={pagination.next_page==null}
        className="rounded-md p-2 flex items-center bg-primary hover:bg-primary/80 hover:shadow-md active:scale-95 transition-all duration-200 cursor-pointer"
    >
        <ChevronRightIcon className="h-7 w-7 text-black" />
    </button>

    <div className="flex gap-2 items-center">
        <select
        value={pagination.per_page}
        onChange={(el)=>{
            handlerPagination((prev)=>({
                ...prev,
                per_page:Number(el.target.value)
            }))
        }}
        name="per_page"
        className="bg-primary rounded-md p-2 cursor-pointer outline-none hover:bg-primary/80 focus:ring-2 focus:ring-primary/50 transition-all duration-200"
        >
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={50}>50</option>
        <option value={100}>100</option>
        </select>

        <span className="flex p-2">
        {t('items_per_page')}
        </span>
    </div>
    </div>
    )
}