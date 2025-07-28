import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Plus, FileText, Calculator, TrendingUp, Settings } from "@phosphor-icons/react"
import { QuoteWizard } from './components/QuoteWizard'
import { MaterialsManager } from './components/MaterialsManager'

interface Quote {
  id: string
  projectName: string
  customerName: string
  projectType: string
  totalPrice: number
  confidenceScore: number
  status: 'draft' | 'completed' | 'sent'
  createdAt: string
}

function App() {
  const [quotes, setQuotes] = useKV<Quote[]>("quotes", [])
  const [activeTab, setActiveTab] = useState("dashboard")
  const [showQuoteWizard, setShowQuoteWizard] = useState(false)

  // Mock data for demonstration
  const mockQuotes: Quote[] = [
    {
      id: "1",
      projectName: "Bathroom Mirror Installation",
      customerName: "Smith Residence",
      projectType: "mirror-custom",
      totalPrice: 450,
      confidenceScore: 92,
      status: "completed",
      createdAt: "2024-01-15"
    },
    {
      id: "2", 
      projectName: "Glass Table Top",
      customerName: "Johnson Office",
      projectType: "table-top",
      totalPrice: 890,
      confidenceScore: 87,
      status: "sent",
      createdAt: "2024-01-14"
    }
  ]

  const handleQuoteCreated = (newQuote: Quote) => {
    setQuotes((currentQuotes) => [...currentQuotes, newQuote])
  }
  const totalQuotes = quotes.length || mockQuotes.length
  const allQuotes = quotes.length > 0 ? quotes : mockQuotes
  const totalValue = allQuotes.reduce((sum, quote) => sum + quote.totalPrice, 0)
  const avgConfidence = Math.round(allQuotes.reduce((sum, quote) => sum + quote.confidenceScore, 0) / allQuotes.length)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Calculator className="w-5 h-5 text-primary-foreground" weight="bold" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Glass & Mirror Quotes</h1>
                <p className="text-sm text-muted-foreground">AI-Enhanced Quote Management</p>
              </div>
            </div>
            <Button 
              onClick={() => setShowQuoteWizard(true)}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-medium"
            >
              <Plus className="w-4 h-4 mr-2" weight="bold" />
              Create New Quote
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard" className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="quotes" className="flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>Quotes</span>
            </TabsTrigger>
            <TabsTrigger value="materials" className="flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Materials</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>Analytics</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Dashboard Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Quotes</CardTitle>
                  <CardDescription className="text-2xl font-bold text-foreground">{totalQuotes}</CardDescription>
                </CardHeader>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Value</CardTitle>
                  <CardDescription className="text-2xl font-bold text-foreground">
                    ${totalValue.toLocaleString()}
                  </CardDescription>
                </CardHeader>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Avg Confidence</CardTitle>
                  <CardDescription className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-foreground">{avgConfidence}%</span>
                    <Progress value={avgConfidence} className="flex-1" />
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>

            {/* Recent Quotes */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Quotes</CardTitle>
                <CardDescription>Your most recent quote activity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {allQuotes.map((quote) => (
                    <div key={quote.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <h3 className="font-medium">{quote.projectName}</h3>
                        <p className="text-sm text-muted-foreground">{quote.customerName}</p>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary" className="text-xs">
                            {quote.projectType.replace('-', ' ')}
                          </Badge>
                          <Badge 
                            variant={quote.status === 'completed' ? 'default' : 'outline'}
                            className="text-xs"
                          >
                            {quote.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right space-y-1">
                        <p className="font-medium">${quote.totalPrice.toLocaleString()}</p>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-muted-foreground">Confidence:</span>
                          <span className="text-xs font-medium">{quote.confidenceScore}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="quotes">
            <Card>
              <CardHeader>
                <CardTitle>All Quotes</CardTitle>
                <CardDescription>Manage and view all your quotes</CardDescription>
              </CardHeader>
              <CardContent>
                {allQuotes.length > 0 ? (
                  <div className="space-y-4">
                    {allQuotes.map((quote) => (
                      <div key={quote.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-1">
                          <h3 className="font-medium">{quote.projectName}</h3>
                          <p className="text-sm text-muted-foreground">{quote.customerName}</p>
                          <div className="flex items-center space-x-2">
                            <Badge variant="secondary" className="text-xs">
                              {quote.projectType.replace('-', ' ')}
                            </Badge>
                            <Badge 
                              variant={quote.status === 'completed' ? 'default' : 'outline'}
                              className="text-xs"
                            >
                              {quote.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right space-y-1">
                          <p className="font-medium">${quote.totalPrice.toLocaleString()}</p>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-muted-foreground">Confidence:</span>
                            <span className="text-xs font-medium">{quote.confidenceScore}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium mb-2">No quotes yet</h3>
                    <p className="text-muted-foreground mb-4">Create your first quote to get started</p>
                    <Button 
                      onClick={() => setShowQuoteWizard(true)}
                      className="bg-accent hover:bg-accent/90"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Create New Quote
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="materials">
            <MaterialsManager />
          </TabsContent>

          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle>Business Analytics</CardTitle>
                <CardDescription>Track your quoting performance and trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <TrendingUp className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">Analytics coming soon</h3>
                  <p className="text-muted-foreground">View conversion rates and profit analysis</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Quote Wizard */}
      {showQuoteWizard && (
        <QuoteWizard 
          onClose={() => setShowQuoteWizard(false)} 
          onQuoteCreated={handleQuoteCreated}
        />
      )}
    </div>
  )
}

export default App