import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

import { 
  isAuthorSortedStore, 
  alwaysSaveAsStore, 
  filenameTemplateStore, 
  trimHandleStore, 
  conflictActionStore,
  parseFilenameTemplate 
} from "@/lib/utils"

export default function App(){

  const handleExample = "@morgan"
  const imgIdExample = "HZNuiujXIAAGXjB"
  
  
  const [filenameTemplate, setFilenameTemplate]=useState("$handle $imgid")
  const [isAuthorSorted, setAuthorSorted]=useState(false)
  const [alwaysSaveAs, setAlwaySaveAs]=useState(true)
  const [trimHandle, setTrimHandle]=useState(false)
  const [conflictAction, setConflictAction]=useState<"uniquify" | "prompt" | "overwrite">("uniquify")
  const [fileNameExample, setFileNameExample] = useState(
    parseFilenameTemplate(filenameTemplate, handleExample, imgIdExample, trimHandle, isAuthorSorted)
  )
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
    trimHandleStore.getValue().then((value)=>{
      setTrimHandle(value)
    })
    conflictActionStore.getValue().then((value)=>{
      setConflictAction(value)
    })
  },[])

  useEffect(() => {
    (filenameTemplate.includes("/") && !isAuthorSorted) && setFilenameTemplate(filenameTemplate.slice(filenameTemplate.search("/")+1))
    
    setFileNameExample(parseFilenameTemplate(filenameTemplate, handleExample, imgIdExample, trimHandle, isAuthorSorted))
  }, [filenameTemplate]);


  function handleTemplateChange(newTemplate:string){
    setFilenameTemplate(newTemplate)
    if(timerRef.current){
      clearTimeout(timerRef.current)
    }
    timerRef.current = setTimeout(()=>{
      filenameTemplateStore.setValue(newTemplate)
    },500)

  }

  return(
    <div className="bg-amber-200 max-w-200 mx-auto">
      <div className="mx-5 my-2 flex flex-col gap-3">
        <div className="flex flex-row items-center justify-between p-2">
          <div className="flex flex-col">
            <span className="font-semibold">
              Sort images into folders based on Author
            </span>
            
            <span className="text-sm">Will save in your browser's default Downloads folder</span>
          </div>
          <div>
            <Switch
            className="scale-140"
            checked={isAuthorSorted}
            onCheckedChange={(checked)=>{
              setAuthorSorted(checked);
              isAuthorSortedStore.setValue(checked)
              if (checked) {
                setFilenameTemplate("$handle/" + filenameTemplate);
              } else setFilenameTemplate(filenameTemplate.slice(filenameTemplate.search("/")+1))
            }}
            />
          </div>
        </div>
        <div className="flex flex-row items-center justify-between p-2">
          <div className="flex flex-col">
            <span className="font-semibold">
              Always open file picker dialog
            </span>
          </div>
          <div>
            <Switch
            className="scale-140"
            checked={alwaysSaveAs}
            onCheckedChange={(checked)=>{
              setAlwaySaveAs(checked)
              alwaysSaveAsStore.setValue(checked)
            }}
            />
          </div>
        </div>
        <div className="flex flex-row items-center justify-between p-2">
          <div className="flex flex-col">
            <span className="font-semibold">
              Remove @ from Handle
            </span>
          </div>
          <div>
            <Switch
            className="scale-140"
            checked={trimHandle}
            onCheckedChange={(checked)=>{
              setTrimHandle(checked)
              trimHandleStore.setValue(checked)
              setFileNameExample(parseFilenameTemplate(filenameTemplate, handleExample, imgIdExample, checked, isAuthorSorted))
            }}
            />
          </div>
        </div>
        <div className="flex flex-row items-center justify-between p-2">
          <div className="flex flex-col">
            <span className="font-semibold">
              Default action for conflicting filenames
            </span>
          </div>
          <div>
            <div>
              <RadioGroup className="flex flex-row gap-4"
                defaultValue={conflictAction} 
                value={conflictAction} 
                onValueChange={(value)=>{
                  setConflictAction(value)
                  conflictActionStore.setValue(value)
                }}
                >
                <div className="flex flex-row items-center gap-2 py-2">
                  <RadioGroupItem id="uniquify"value={"uniquify"}/>
                  <Label htmlFor="uniquify">Uniquify</Label>
                </div>
                <div className="flex flex-row items-center gap-2 py-2">
                  <RadioGroupItem value={"overwrite"} id="overwrite"/>
                  <Label htmlFor="overwrite">Overwrite</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        </div>
        <form action="" className="px-2 py-5 flex flex-row justify-between p-2 items-center">
          <div className="flex flex-col">
            <span className="font-semibold">Customize filename</span>
            <span className="text-sm text-black/80">$handle = Twitter Author's Handle </span>
            <span className="text-sm text-black/80">$imgid = Unique Image Id from twitter</span>
          </div>
          <div className="flex flex-col">
            <input 
            type="text" 
            className="bg-amber-300 p-1 rounded-md max-h-10"
            value={filenameTemplate}
            onChange={(e)=>{
              const newTemplate = e.target.value
              handleTemplateChange(newTemplate)
              setFileNameExample(parseFilenameTemplate(newTemplate, handleExample, imgIdExample, trimHandle, isAuthorSorted))
            }}
            />
            <span className="text-sm">Preview:</span>
            <span className="text-sm">{fileNameExample}</span>
          </div>
        </form>
      </div>
    </div>
  )
}