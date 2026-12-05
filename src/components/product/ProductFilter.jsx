import { useTranslation } from "react-i18next"
import { DefaultAllItems } from "../../lib/Enums";
import { firstCapitalize } from "../../lib/firstCapitalize";

export const ProductFilter = ({category,changeHandler})=>{
    
    const {t} = useTranslation()
    // const booleanFields=['status','promotion']
    const FIRST_PAGE = 1;// Ensure the first page after change the category...
    
    return(
    <div className="p-2  ">
        <div className="flex items-center gap-2">
        <label htmlFor="p-1">
            {firstCapitalize(t('category'))}
        </label>
        <select id="category_id" name="category_id" defaultValue={DefaultAllItems??0} 
        onChange={(el)=>changeHandler(
            (prev)=>(
                {
                ...prev,
                page:FIRST_PAGE,
                [el.target.name]:el.target.value
            }
            )
        )}
        className="
        p-2 border border-green-200 rounded-lg 
               focus:outline-none focus:ring-2 
               focus:ring-green-500 cursor-pointer">
            <option disabled>{t('select_category')}</option>
            <option value={DefaultAllItems??0}>{firstCapitalize(t('all_category'))}</option>
            {
                category.map((category)=>
                <option value={category?.id}>{category?.name}</option>)
            }
        </select>

        </div>
        {/* <select name="" id="">
            <option>{t('select_status')}</option>
            <option>{t('active')}</option>            
            <option>{t('disactive')}</option>            
        </select> */}
    </div>
)
}