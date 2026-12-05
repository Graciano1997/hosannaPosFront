import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import Table from "../Table/Table";
import Title from "../general/Title";
import ProductDashboard from "./ProductDashboard";
import { useDispatch, useSelector } from "react-redux";
import { creatingProduct, deleteProduct, fetchProducts, loadingMore, setProducts, updatingProduct} from "../../slices/productSlice";
import CardWrapper from "../general/CardWrapper";
import TabWrapper from "../general/TabWrapper";

const MyStore=()=>{
    const appState=useSelector((state)=>state.appState);
    const {t}=useTranslation();
    const [isShowing,setIsShowing]=useState(false);
    const dispatch = useDispatch();
    const productState = useSelector((state)=>state.productState);

    useEffect(()=>{
        const loadData = async () => {
            await Promise.all([
                dispatch(fetchProducts()),
            ])
        }
        loadData();
    },[dispatch]);

    const categoryState = useSelector((state)=>state.categoryState);
    const filterProductDetails =['id','category_id','image'];
    const filterCategoryDetails =['id','parent_category_id'];
    const products = productState.products || [];
    
    const [collectionToExport,setColumnsToExport]=useState({
        model:t('products'),
        data:products
    });

    useEffect(()=>{
        if(appState.activeTab=="tab1"){
            setColumnsToExport({
                model:t('products'),
                data:products              
        })}

        if(appState.activeTab=="tab2"){
            setColumnsToExport({
                model:t('category'),
                data:categoryState.categories              
        })}



    },[appState.activeTab]);


    return(
        <CardWrapper>
        <Title create={null} title={t('my_store')}
        collectionToExport={collectionToExport}
        />
        <TabWrapper>
        {appState.activeTab=="tab1" &&
            <Table addItem={true} filterDetails={[]} setCollection={setProducts} filterRows={(productState.productFilterRows).concat('category_id')} update={updatingProduct} create={creatingProduct} deleteItem={deleteProduct} dispatcher={setProducts} fetcher={fetchProducts} collection={products || []} loadingMore={loadingMore} fetcherParam={productState.last_created_at}/>
        }

        {appState.activeTab=="tab2"  && (<ProductDashboard/>)}
        </TabWrapper>
        </CardWrapper>
    )
};

export default MyStore;