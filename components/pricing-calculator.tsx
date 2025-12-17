"use client"

import { useState, useMemo } from "react"
import { Calculator, Plus, Trash2, RotateCcw, DollarSign, TrendingUp, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

interface Ingredient {
  id: string
  name: string
  cost: number
}

export function PricingCalculator() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([{ id: "1", name: "", cost: 0 }])
  const [packagingCost, setPackagingCost] = useState<number>(0)
  const [hiddenCostsPercentage, setHiddenCostsPercentage] = useState<number>(20)
  const [profitMargin, setProfitMargin] = useState<number>(100)

  const addIngredient = () => {
    setIngredients([...ingredients, { id: Date.now().toString(), name: "", cost: 0 }])
  }

  const removeIngredient = (id: string) => {
    if (ingredients.length > 1) {
      setIngredients(ingredients.filter((ing) => ing.id !== id))
    }
  }

  const updateIngredient = (id: string, field: "name" | "cost", value: string | number) => {
    setIngredients(ingredients.map((ing) => (ing.id === id ? { ...ing, [field]: value } : ing)))
  }

  const resetAll = () => {
    setIngredients([{ id: "1", name: "", cost: 0 }])
    setPackagingCost(0)
    setHiddenCostsPercentage(20)
    setProfitMargin(100)
  }

  const calculations = useMemo(() => {
    const ingredientsCost = ingredients.reduce((sum, ing) => sum + (ing.cost || 0), 0)
    const baseCost = ingredientsCost + packagingCost
    const hiddenCosts = baseCost * (hiddenCostsPercentage / 100)
    const totalCost = baseCost + hiddenCosts
    const profit = totalCost * (profitMargin / 100)
    const suggestedPrice = totalCost + profit

    return {
      totalCost,
      profit,
      suggestedPrice,
    }
  }, [ingredients, packagingCost, hiddenCostsPercentage, profitMargin])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#A85D48] rounded-full mb-4">
          <Calculator className="w-8 h-8 text-white" />
        </div>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#3C4650] mb-2">Calculadora de Lucro Real</h1>
      </div>

      {/* Main Card */}
      <Card className="bg-white shadow-xl border-0 rounded-2xl overflow-hidden">
        <CardHeader className="border-b border-[#F5F0E6] pb-4">
          <h2 className="font-serif text-xl text-[#3C4650] font-semibold">Custos da Receita</h2>
        </CardHeader>

        <CardContent className="p-6 space-y-6">
          {/* Ingredients Section */}
          <div className="space-y-4">
            <Label className="font-serif text-[#3C4650] text-lg">Ingredientes</Label>
            <div className="space-y-3">
              {ingredients.map((ingredient, index) => (
                <div key={ingredient.id} className="flex gap-3 items-start">
                  <div className="flex-1">
                    <Input
                      type="text"
                      placeholder="Nome do Ingrediente"
                      value={ingredient.name}
                      onChange={(e) => updateIngredient(ingredient.id, "name", e.target.value)}
                      className="bg-[#F5F0E6]/50 border-[#3C4650]/20 text-[#3C4650] placeholder:text-[#3C4650]/40 h-12"
                    />
                  </div>
                  <div className="w-32">
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3C4650]/60 text-sm">R$</span>
                      <Input
                        type="number"
                        placeholder="0,00"
                        value={ingredient.cost || ""}
                        onChange={(e) =>
                          updateIngredient(ingredient.id, "cost", Number.parseFloat(e.target.value) || 0)
                        }
                        className="bg-[#F5F0E6]/50 border-[#3C4650]/20 text-[#3C4650] pl-9 h-12"
                        min="0"
                        step="0.01"
                      />
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeIngredient(ingredient.id)}
                    disabled={ingredients.length === 1}
                    className="h-12 w-12 text-[#3C4650]/60 hover:text-[#A85D48] hover:bg-[#A85D48]/10 disabled:opacity-30"
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                </div>
              ))}
            </div>
            <Button
              variant="ghost"
              onClick={addIngredient}
              className="text-[#A85D48] hover:text-[#A85D48] hover:bg-[#A85D48]/10 font-medium"
            >
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Ingrediente
            </Button>
          </div>

          {/* Packaging Cost */}
          <div className="space-y-2">
            <Label className="font-serif text-[#3C4650] text-lg">Custo da Embalagem</Label>
            <p className="text-sm text-[#3C4650]/60">Caixa, Laço, Tag, etc.</p>
            <div className="relative max-w-xs">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3C4650]/60 text-sm">R$</span>
              <Input
                type="number"
                placeholder="0,00"
                value={packagingCost || ""}
                onChange={(e) => setPackagingCost(Number.parseFloat(e.target.value) || 0)}
                className="bg-[#F5F0E6]/50 border-[#3C4650]/20 text-[#3C4650] pl-9 h-12"
                min="0"
                step="0.01"
              />
            </div>
          </div>

          {/* Hidden Costs */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-serif text-[#3C4650] text-lg">Custos Invisíveis</Label>
                <p className="text-sm text-[#3C4650]/60">Gás, Luz, Água</p>
              </div>
              <span className="text-2xl font-bold text-[#A85D48]">{hiddenCostsPercentage}%</span>
            </div>
            <div className="flex gap-2">
              {[10, 20, 30].map((value) => (
                <Button
                  key={value}
                  variant={hiddenCostsPercentage === value ? "default" : "outline"}
                  onClick={() => setHiddenCostsPercentage(value)}
                  className={
                    hiddenCostsPercentage === value
                      ? "bg-[#A85D48] hover:bg-[#8B4D3B] text-white border-0"
                      : "border-[#3C4650]/20 text-[#3C4650] hover:bg-[#A85D48]/10 hover:text-[#A85D48] hover:border-[#A85D48]"
                  }
                >
                  {value}%
                </Button>
              ))}
            </div>
          </div>

          {/* Profit Margin Slider */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-serif text-[#3C4650] text-lg">Margem de Lucro</Label>
                <p className="text-sm text-[#3C4650]/60">Quanto você quer lucrar?</p>
              </div>
              <span className="text-2xl font-bold text-[#A85D48]">{profitMargin}%</span>
            </div>
            <Slider
              value={[profitMargin]}
              onValueChange={(value) => setProfitMargin(value[0])}
              max={300}
              min={0}
              step={5}
              className="w-full [&_[role=slider]]:bg-[#A85D48] [&_[role=slider]]:border-[#A85D48] [&_.bg-primary]:bg-[#A85D48]"
            />
            <div className="flex justify-between text-xs text-[#3C4650]/50">
              <span>0%</span>
              <span>150%</span>
              <span>300%</span>
            </div>
          </div>
        </CardContent>

        {/* Results Dashboard */}
        <div className="bg-[#3C4650] p-6 md:p-8">
          <h3 className="font-serif text-white/80 text-sm uppercase tracking-wider mb-6">Resumo Financeiro</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Total Cost */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <Tag className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-white/60 text-sm">Custo Total da Receita</span>
              </div>
              <p className="text-white text-2xl font-bold font-sans">{formatCurrency(calculations.totalCost)}</p>
            </div>

            {/* Net Profit */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-white/60 text-sm">Lucro Líquido</span>
              </div>
              <p className="text-white text-2xl font-bold font-sans">{formatCurrency(calculations.profit)}</p>
            </div>

            {/* Suggested Price */}
            <div className="text-center md:text-left bg-[#D4AF37]/20 rounded-xl p-4 -m-2 md:m-0 md:p-4">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-[#D4AF37] text-sm font-medium">Preço de Venda Sugerido</span>
              </div>
              <p className="text-[#D4AF37] text-3xl md:text-4xl font-bold font-sans">
                {formatCurrency(calculations.suggestedPrice)}
              </p>
            </div>
          </div>
        </div>

        {/* Reset Button */}
        <div className="p-6 bg-[#F5F0E6]/50">
          <Button
            variant="outline"
            onClick={resetAll}
            className="w-full border-[#3C4650]/20 text-[#3C4650] hover:bg-[#3C4650] hover:text-white h-12 bg-transparent"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Resetar Calculadora
          </Button>
        </div>
      </Card>

      {/* Footer */}
      <p className="text-center text-[#3C4650]/50 text-sm mt-6">Precifique com confiança</p>
    </div>
  )
}
