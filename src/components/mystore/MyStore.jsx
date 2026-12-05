import { useTranslation } from "react-i18next";
import Title from "../general/Title";
import CardWrapper from "../general/CardWrapper";
import TabWrapper from "../general/TabWrapper";

const MyStore=()=>{

    const {t}=useTranslation();
	
const collectionToExport={
        model:t('my_store'),
        data:[]
    };    

return(
        <CardWrapper>
        <Title create={null} title={t('my_store')}
        collectionToExport={collectionToExport}
        />
        <TabWrapper>
       <h1 className="text-center text-xl text-green-600">Em implementação ....</h1>
        </TabWrapper>
        </CardWrapper>
    )
};

export default MyStore;
