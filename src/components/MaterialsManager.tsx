import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Settings, Plus } from "@phosphor-icons/react"

export function MaterialsManager() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Materials Management</h2>
          <p className="text-muted-foreground">Configure pricing, inventory, and service rates</p>
        </div>
        <Button className="bg-accent hover:bg-accent/90">
          <Plus className="w-4 h-4 mr-2" />
          Add Material
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Settings className="w-5 h-5 mr-2" />
              Glass Types
            </CardTitle>
            <CardDescription>Manage glass types and thicknesses</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Configure pricing for different glass types</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Settings className="w-5 h-5 mr-2" />
              Edge Work
            </CardTitle>
            <CardDescription>Define edge finishing options</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Set rates for different edge treatments</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Settings className="w-5 h-5 mr-2" />
              Labor Rates
            </CardTitle>
            <CardDescription>Configure hourly rates and overhead</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Set labor costs and markup defaults</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}