"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, Upload, Calendar, Send, Key, Zap, LogOut } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const TaskSelector = ({ selectedTask, onTaskChange }: any) => {
  const tasks = [
    { id: "email", name: "Send Email", icon: Mail, color: "from-blue-500 to-blue-600" },
    { id: "sms", name: "Send SMS", icon: Phone, color: "from-green-500 to-green-600" },
    { id: "upload", name: "Upload File", icon: Upload, color: "from-purple-500 to-purple-600" },
    { id: "calendar", name: "Schedule Meeting", icon: Calendar, color: "from-orange-500 to-orange-600" },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {tasks.map((task) => (
        <motion.div key={task.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Card
            className={`cursor-pointer transition-all duration-300 ${
              selectedTask === task.id
                ? "bg-white/20 border-white/40 ring-2 ring-purple-500"
                : "bg-white/10 border-white/20 hover:bg-white/15"
            }`}
            onClick={() => onTaskChange(task.id)}
          >
            <CardContent className="p-4 text-center">
              <div
                className={`w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-r ${task.color} flex items-center justify-center`}
              >
                <task.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white font-medium">{task.name}</h3>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}

const ApiProviderSelector = ({ task, selectedProvider, onProviderChange }: any) => {
  const providers = {
    email: [
      { id: "sendgrid", name: "SendGrid", description: "Reliable email delivery service" },
      { id: "gmail", name: "Gmail API", description: "Send via Gmail account" },
      { id: "mailgun", name: "Mailgun", description: "Developer-focused email service" },
    ],
    sms: [
      { id: "twilio", name: "Twilio", description: "Leading SMS/Voice platform" },
      { id: "gupshup", name: "Gupshup", description: "WhatsApp & SMS messaging" },
      { id: "textbelt", name: "Textbelt", description: "Simple SMS API" },
    ],
    upload: [
      { id: "firebase", name: "Firebase Storage", description: "Google Cloud storage" },
      { id: "aws", name: "AWS S3", description: "Amazon cloud storage" },
      { id: "supabase", name: "Supabase", description: "Open source alternative" },
    ],
    calendar: [
      { id: "google", name: "Google Calendar", description: "Google Calendar integration" },
      { id: "outlook", name: "Outlook", description: "Microsoft Calendar" },
      { id: "cronofy", name: "Cronofy", description: "Universal calendar API" },
    ],
  }

  if (!task || !providers[task]) return null

  return (
    <div className="space-y-4">
      <Label className="text-white text-lg">Choose API Provider</Label>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {providers[task].map((provider) => (
          <motion.div key={provider.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Card
              className={`cursor-pointer transition-all duration-300 ${
                selectedProvider === provider.id
                  ? "bg-white/20 border-white/40 ring-2 ring-purple-500"
                  : "bg-white/10 border-white/20 hover:bg-white/15"
              }`}
              onClick={() => onProviderChange(provider.id)}
            >
              <CardContent className="p-4">
                <h4 className="text-white font-medium mb-2">{provider.name}</h4>
                <p className="text-gray-300 text-sm">{provider.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

const ApiKeyInput = ({ provider, onApiKeyChange }: any) => {
  const [apiKey, setApiKey] = useState("")
  const [showKey, setShowKey] = useState(false)

  useEffect(() => {
    // Load saved API key from localStorage
    const savedKey = localStorage.getItem(`apiKey_${provider}`)
    if (savedKey) {
      setApiKey(savedKey)
      onApiKeyChange(savedKey)
    }
  }, [provider, onApiKeyChange])

  const handleSaveKey = () => {
    localStorage.setItem(`apiKey_${provider}`, apiKey)
    onApiKeyChange(apiKey)
    alert("API key saved successfully!")
  }

  if (!provider) return null

  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20">
      <CardHeader>
        <CardTitle className="text-white flex items-center">
          <Key className="w-5 h-5 mr-2" />
          API Configuration for {provider}
        </CardTitle>
        <CardDescription className="text-gray-300">
          Enter your API key for {provider}. It will be stored locally in your browser.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="apiKey" className="text-white">
            API Key
          </Label>
          <div className="flex space-x-2">
            <Input
              id="apiKey"
              type={showKey ? "text" : "password"}
              placeholder={`Enter your ${provider} API key`}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="flex-1 bg-white/5 border-white/20 text-white placeholder:text-gray-400"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowKey(!showKey)}
              className="bg-white/5 border-white/20 text-white hover:bg-white/10"
            >
              {showKey ? "Hide" : "Show"}
            </Button>
          </div>
        </div>
        <Button
          onClick={handleSaveKey}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0"
        >
          Save API Key
        </Button>
      </CardContent>
    </Card>
  )
}

const EmailForm = ({ provider, apiKey }: any) => {
  const [formData, setFormData] = useState({
    to: "",
    subject: "",
    message: "",
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!apiKey) {
      alert("Please configure your API key first")
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      alert(`Email sent successfully via ${provider}!`)
      setIsLoading(false)
      setFormData({ to: "", subject: "", message: "" })
    }, 2000)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="to" className="text-white">
          To
        </Label>
        <Input
          id="to"
          type="email"
          placeholder="recipient@example.com"
          value={formData.to}
          onChange={(e) => setFormData({ ...formData, to: e.target.value })}
          className="bg-white/5 border-white/20 text-white placeholder:text-gray-400"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject" className="text-white">
          Subject
        </Label>
        <Input
          id="subject"
          placeholder="Email subject"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          className="bg-white/5 border-white/20 text-white placeholder:text-gray-400"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="text-white">
          Message
        </Label>
        <Textarea
          id="message"
          placeholder="Your email message..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="bg-white/5 border-white/20 text-white placeholder:text-gray-400 min-h-32"
          required
        />
      </div>

      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white border-0"
          disabled={isLoading}
        >
          {isLoading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
            />
          ) : (
            <Send className="w-4 h-4 mr-2" />
          )}
          Send Email via {provider}
        </Button>
      </motion.div>
    </form>
  )
}

const SmsForm = ({ provider, apiKey }: any) => {
  const [formData, setFormData] = useState({
    to: "",
    message: "",
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!apiKey) {
      alert("Please configure your API key first")
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      alert(`SMS sent successfully via ${provider}!`)
      setIsLoading(false)
      setFormData({ to: "", message: "" })
    }, 2000)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="phone" className="text-white">
          Phone Number
        </Label>
        <Input
          id="phone"
          type="tel"
          placeholder="+1 (555) 123-4567"
          value={formData.to}
          onChange={(e) => setFormData({ ...formData, to: e.target.value })}
          className="bg-white/5 border-white/20 text-white placeholder:text-gray-400"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="smsMessage" className="text-white">
          Message
        </Label>
        <Textarea
          id="smsMessage"
          placeholder="Your SMS message..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="bg-white/5 border-white/20 text-white placeholder:text-gray-400"
          maxLength={160}
          required
        />
        <p className="text-xs text-gray-400">{formData.message.length}/160 characters</p>
      </div>

      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white border-0"
          disabled={isLoading}
        >
          {isLoading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
            />
          ) : (
            <Send className="w-4 h-4 mr-2" />
          )}
          Send SMS via {provider}
        </Button>
      </motion.div>
    </form>
  )
}

export default function TasksPage() {
  const [user, setUser] = useState<any>(null)
  const [selectedTask, setSelectedTask] = useState("")
  const [selectedProvider, setSelectedProvider] = useState("")
  const [apiKey, setApiKey] = useState("")
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  const handleTaskChange = (task: string) => {
    setSelectedTask(task)
    setSelectedProvider("")
    setApiKey("")
  }

  const handleProviderChange = (provider: string) => {
    setSelectedProvider(provider)
    // Load saved API key for this provider
    const savedKey = localStorage.getItem(`apiKey_${provider}`)
    if (savedKey) {
      setApiKey(savedKey)
    } else {
      setApiKey("")
    }
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-70"
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-white/10 bg-white/5 backdrop-blur-md"
        >
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Link href="/dashboard" className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-white">NeonCRM</span>
                </Link>
              </div>

              <nav className="hidden md:flex items-center space-x-6">
                <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors">
                  Dashboard
                </Link>
                <Link href="/leads" className="text-gray-300 hover:text-white transition-colors">
                  Leads
                </Link>
                <Link href="/tasks" className="text-white hover:text-purple-300 transition-colors">
                  Tasks
                </Link>
                <Link href="/settings" className="text-gray-300 hover:text-white transition-colors">
                  Settings
                </Link>
              </nav>

              <div className="flex items-center space-x-4">
                <span className="text-white">Welcome, {user.name}</span>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="text-white hover:bg-white/10">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="container mx-auto px-6 py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Multi-API Task Center</h1>
            <p className="text-gray-300">
              Choose your task, select your preferred API provider, and execute with dynamic switching
            </p>
          </motion.div>

          {/* Task Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Step 1: Select Task</CardTitle>
                <CardDescription className="text-gray-300">Choose what you want to accomplish</CardDescription>
              </CardHeader>
              <CardContent>
                <TaskSelector selectedTask={selectedTask} onTaskChange={handleTaskChange} />
              </CardContent>
            </Card>
          </motion.div>

          {/* Provider Selection */}
          {selectedTask && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-8"
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Step 2: Choose API Provider</CardTitle>
                  <CardDescription className="text-gray-300">Select your preferred service provider</CardDescription>
                </CardHeader>
                <CardContent>
                  <ApiProviderSelector
                    task={selectedTask}
                    selectedProvider={selectedProvider}
                    onProviderChange={handleProviderChange}
                  />
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* API Key Configuration */}
          {selectedProvider && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-8"
            >
              <ApiKeyInput provider={selectedProvider} onApiKeyChange={setApiKey} />
            </motion.div>
          )}

          {/* Task Execution */}
          {selectedTask && selectedProvider && apiKey && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Step 3: Execute Task</CardTitle>
                  <CardDescription className="text-gray-300">
                    Complete your task using {selectedProvider}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {selectedTask === "email" && <EmailForm provider={selectedProvider} apiKey={apiKey} />}
                  {selectedTask === "sms" && <SmsForm provider={selectedProvider} apiKey={apiKey} />}
                  {selectedTask === "upload" && (
                    <div className="text-center py-8">
                      <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-300">File upload form coming soon...</p>
                    </div>
                  )}
                  {selectedTask === "calendar" && (
                    <div className="text-center py-8">
                      <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-300">Calendar integration coming soon...</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Status Display */}
          {selectedTask && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-8"
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-medium">Current Configuration</h3>
                      <div className="flex items-center space-x-4 mt-2">
                        <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                          Task: {selectedTask || "None"}
                        </Badge>
                        <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                          Provider: {selectedProvider || "None"}
                        </Badge>
                        <Badge
                          className={`${apiKey ? "bg-purple-500/20 text-purple-300 border-purple-500/30" : "bg-red-500/20 text-red-300 border-red-500/30"}`}
                        >
                          API Key: {apiKey ? "Configured" : "Not Set"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  )
}
