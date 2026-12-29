import { Switch } from "@/components/ui/switch"

import { isAuthorSortedStore, alwaysSaveAsStore } from "@/lib/utils"

export default function App(){
  const [isAuthorSorted, setAuthorSorted]=useState(false)
  const [alwaysSaveAs, setAlwaySaveAs]=useState(true)
  

  useEffect(()=>{
    isAuthorSortedStore.getValue().then((value)=>{
      setAuthorSorted(value)
    })
    alwaysSaveAsStore.getValue().then((value)=>{
      setAlwaySaveAs(value)
    })
  })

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
            onCheckedChange={(checked)=>{setAuthorSorted(checked);isAuthorSortedStore.setValue(checked)}}
            />
          </div>
        </div>
        <div className="flex flex-row justify-between p-2">
          <div className="flex flex-col">
            <span className="font-semibold">
              Always open file picker dialog
            </span>
          </div>
          <div>
            <Switch
            checked={alwaysSaveAs}
            onCheckedChange={(checked)=>{setAlwaySaveAs(checked);alwaysSaveAsStore.setValue(checked)}}
            />
          </div>
        </div>
        <form action="" className="px-2 py-5">
          <input type="text" className="bg-amber-300 p-1 rounded-md"/>
        </form>
      </div>
    </div>
  )
}