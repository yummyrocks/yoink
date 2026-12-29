import { Switch } from "@/components/ui/switch"

export default function App(){
  return(
    <div className="bg-amber-200">
      <div className="mx-5 my-2">
        <div className="flex flex-row justify-between">
          <div>
            Sort Author's into folders
          </div>
          <div>
            <Switch/>
          </div>
        </div>
        <div className="flex flex-row justify-between">
          <div>
            Always open file picker dialog
          </div>
          <div>
            <Switch/>
          </div>
        </div>
        <form action="">
          <input type="text" className="bg-amber-300"/>
        </form>
      </div>
    </div>
  )
}