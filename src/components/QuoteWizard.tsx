import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { X, ArrowLeft, ArrowRight, Sparkles, User, Upload, CheckCircle } from "@phosphor-icons/react"

interface QuoteWizardProps {
  onClose: () => void
  onQuoteCreated: (quote: any) => void
}

interface WizardStep {
  id: string
  title: string
  subtitle: string
  isCompleted: boolean
  isActive: boolean
}

export function QuoteWizard({ onClose, onQuoteCreated }: QuoteWizardProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedMode, setSelectedMode] = useState<'ai' | 'manual' | null>(null)
  const [projectDescription, setProjectDescription] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const steps: WizardStep[] = [
    {
      id: 'overview',
      title: 'Project Overview',
      subtitle: 'Tell us about your project',
      isCompleted: currentStep > 0,
      isActive: currentStep === 0
    },
    {
      id: 'analysis',
      title: 'AI Analysis',
      subtitle: 'AI analyzes your project requirements',
      isCompleted: currentStep > 1,
      isActive: currentStep === 1
    },
    {
      id: 'costs',
      title: 'Our Costs',
      subtitle: 'Materials & labor costs',
      isCompleted: currentStep > 2,
      isActive: currentStep === 2
    },
    {
      id: 'accuracy',
      title: 'Accuracy Assessment',
      subtitle: 'AI confidence analysis & recommendations',
      isCompleted: currentStep > 3,
      isActive: currentStep === 3
    },
    {
      id: 'pricing',
      title: 'Customer Pricing',
      subtitle: 'Set markup and final pricing',
      isCompleted: currentStep > 4,
      isActive: currentStep === 4
    },
    {
      id: 'generate',
      title: 'Review & Generate',
      subtitle: 'Final review and quote generation',
      isCompleted: currentStep > 5,
      isActive: currentStep === 5
    }
  ]

  const progressPercentage = Math.round(((currentStep + 1) / steps.length) * 100)

  const handleNext = async () => {
    if (currentStep === 0 && selectedMode === 'ai' && projectDescription.trim()) {
      setIsAnalyzing(true)
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 2000))
      setIsAnalyzing(false)
    }
    
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const canProceed = () => {
    if (currentStep === 0) {
      return selectedMode && (selectedMode === 'manual' || projectDescription.trim())
    }
    return true
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center space-x-3">
            <h2 className="text-xl font-bold">Create New Quote</h2>
            <p className="text-sm text-muted-foreground">AI-powered quote generation wizard</p>
            {isAnalyzing && (
              <Badge variant="secondary" className="animate-pulse">
                <Sparkles className="w-3 h-3 mr-1" />
                Loading
              </Badge>
            )}
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
        </div>

        {/* Progress Section */}
        <div className="p-6 border-b bg-muted/30">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium">Step {currentStep + 1} of {steps.length}</span>
            <span className="text-sm text-muted-foreground">{progressPercentage}% Complete</span>
          </div>
          
          <Progress value={progressPercentage} className="mb-6" />
          
          {/* Step Indicators */}
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center flex-1">
                <div className="flex items-center w-full">
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors
                    ${step.isCompleted 
                      ? 'bg-primary text-primary-foreground' 
                      : step.isActive 
                        ? 'bg-accent text-accent-foreground' 
                        : 'bg-muted text-muted-foreground'
                    }
                  `}>
                    {step.isCompleted ? (
                      <CheckCircle className="w-4 h-4" weight="fill" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`
                      flex-1 h-0.5 mx-2 transition-colors
                      ${step.isCompleted ? 'bg-primary' : 'bg-border'}
                    `} />
                  )}
                </div>
                <div className="text-center mt-2">
                  <p className={`text-xs font-medium ${step.isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-muted-foreground max-w-20 leading-tight">
                    {step.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 280px)' }}>
          {currentStep === 0 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2 flex items-center">
                  <div className="w-5 h-5 mr-2 text-primary">📋</div>
                  Project Overview
                </h3>
                <p className="text-muted-foreground mb-6">Tell us about your project</p>
              </div>

              {/* Mode Selection */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <Card 
                  className={`cursor-pointer transition-all ${selectedMode === 'ai' ? 'ring-2 ring-accent' : 'hover:bg-muted/50'}`}
                  onClick={() => setSelectedMode('ai')}
                >
                  <CardContent className="p-4 text-center">
                    <Sparkles className="w-8 h-8 mx-auto mb-3 text-accent" />
                    <h4 className="font-medium mb-2">AI Analysis</h4>
                    <p className="text-sm text-muted-foreground">Describe in natural language</p>
                  </CardContent>
                </Card>

                <Card 
                  className={`cursor-pointer transition-all ${selectedMode === 'manual' ? 'ring-2 ring-accent' : 'hover:bg-muted/50'}`}
                  onClick={() => setSelectedMode('manual')}
                >
                  <CardContent className="p-4 text-center">
                    <User className="w-8 h-8 mx-auto mb-3 text-accent" />
                    <h4 className="font-medium mb-2">Manual Entry</h4>
                    <p className="text-sm text-muted-foreground">Fill structured form</p>
                  </CardContent>
                </Card>
              </div>

              {/* AI Mode Content */}
              {selectedMode === 'ai' && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center text-base">
                      <Sparkles className="w-5 h-5 mr-2" />
                      AI Project Analyzer
                    </CardTitle>
                    <CardDescription>
                      Describe your project in plain text or upload images/PDFs, and AI will extract specifications automatically.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="description">Project Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Describe your glass project... For example: 'I need a 45 x 12.5 inch glass table top made from 1/2 inch tempered glass with polished edges' or 'Two pieces: one 24×36 mirror and one 18×24 glass shelf, both 1/4 inch thick'"
                        value={projectDescription}
                        onChange={(e) => setProjectDescription(e.target.value)}
                        className="min-h-32 resize-none"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Include dimensions, quantities, glass type, thickness, edge work, and any special requirements.
                      </p>
                    </div>

                    <div>
                      <Label>Upload Files (Optional)</Label>
                      <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:bg-muted/50 transition-colors cursor-pointer">
                        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm font-medium mb-1">Upload Images, PDFs, or Documents</p>
                        <p className="text-xs text-muted-foreground">
                          Supported: Images (JPG, PNG), PDFs, Text files • Max 10MB per file
                        </p>
                      </div>
                    </div>

                    <Button 
                      className="w-full bg-accent hover:bg-accent/90" 
                      disabled={!projectDescription.trim()}
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Analyze Project
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Manual Mode Content */}
              {selectedMode === 'manual' && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center text-base">
                      <User className="w-5 h-5 mr-2" />
                      Manual Entry
                    </CardTitle>
                    <CardDescription>
                      Fill out the structured form with your project details.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-center text-muted-foreground py-8">
                      Manual entry form will be implemented here
                    </p>
                  </CardContent>
                </Card>
              )}

              {selectedMode && (
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <button className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Review & Edit Extracted Specifications
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Other steps placeholder */}
          {currentStep > 0 && (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium mb-2">{steps[currentStep].title}</h3>
              <p className="text-muted-foreground mb-4">{steps[currentStep].subtitle}</p>
              <p className="text-sm text-muted-foreground">Step content will be implemented here</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t bg-muted/30">
          <Button 
            variant="outline" 
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          
          <Button 
            onClick={handleNext}
            disabled={!canProceed() || isAnalyzing}
            className="bg-primary hover:bg-primary/90"
          >
            {currentStep === steps.length - 1 ? 'Generate Quote' : 'Next'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  )
}