import { Switch } from "@/components/ui/switch"

import { isAuthorSortedStore, alwaysSaveAsStore, filenameTemplateStore } from "@/lib/utils"

export default function App(){
  const [isAuthorSorted, setAuthorSorted]=useState(false)
  const [alwaysSaveAs, setAlwaySaveAs]=useState(true)
  const [filenameTemplate, setFilenameTemplate]=useState("$handle $imgid")
  const timerRef = useRef<ReturnType<typeof setTimeout>| null>(null);


  useEffect(()=>{
    isAuthorSortedStore.getValue().then((value)=>{
      setAuthorSorted(value)
    })
    alwaysSaveAsStore.getValue().then((value)=>{
      setAlwaySaveAs(value)
    })
    filenameTemplateStore.getValue().then((value)=>{
      setFilenameTemplate(value)
    })
  },[])

  function handleTemplateChange(newTemplate:string){
    console.log(newTemplate)
    setFilenameTemplate(newTemplate)
    if(timerRef.current){
      clearTimeout(timerRef.current)
    }
    timerRef.current = setTimeout(()=>{
      filenameTemplateStore.setValue(newTemplate)
    },500)

  }

  return(
    <div className="bg-amber-200">
      <div className="mx-5 my-2">
        <div className="flex flex-row justify-between p-2">
          <div className="flex flex-col">
            <span className="font-semibold">
              Sort images into folders based on Author
            </span>
            
            <span className="text-sm">Will save in your browser's default Downloads folder</span>
          </div>
          <div>
            <Switch
            checked={isAuthorSorted}
            onCheckedChange={(checked)=>{
              setAuthorSorted(checked);
              isAuthorSortedStore.setValue(checked)
            }}
            />
          </div>
        </div>
        <div className="flex flex-row justify-between p-2">
          <div className="flex flex-col">
            <span className="font-semibold">
              Always open file picker dialog
            </span>
            <span className="text-sm">
              Always disbled if Author Sorted is enabled
            </span>
          </div>
          <div>
            <Switch
            disabled={isAuthorSorted}
            checked={isAuthorSorted ? false : alwaysSaveAs}
            onCheckedChange={(checked)=>{
              setAlwaySaveAs(checked)
              alwaysSaveAsStore.setValue(checked)
            }}
            />
          </div>
        </div>
        <form action="" className="px-2 py-5 flex flex-row justify-between p-2">
          <div className="flex flex-col max-h-10">
            <span>$handle = Twitter Author's Handle </span>
            <span>$imgid = Unique Image Id from twitter</span>
          </div>
          <input 
          type="text" 
          className="bg-amber-300 p-1 rounded-md"
          value={filenameTemplate}
          onChange={(e)=>{handleTemplateChange(e.target.value)}}
          />
        </form>
      </div>
    </div>
  )
}