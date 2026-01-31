"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Key, User, Bell, Shield, Trash2, Download, Zap, LogOut } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function SettingsPage() {
  const [user, setUser] = useState<any>(null)
  const [apiKeys, setApiKeys] = useState<any>({})
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
      return
    }
    setUser(JSON.parse(userData))

    // Load all API keys from localStorage
    const keys: any = {}
    const providers = [
      "sendgrid",
      "gmail",
      "mailgun",
      "twilio",
      "gupshup",
      "textbelt",
      "firebase",
      "aws",
      "supabase",
      "google",
      "outlook",
      "cronofy",
    ]
    providers.forEach((provider) => {
      const key = localStorage.getItem(`apiKey_${provider}`)
      if (key) {
        keys[provider] = key
      }
    })
    setApiKeys(keys)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  const clearApiKey = (provider: string) => {
    localStorage.removeItem(`apiKey_${provider}`)
    const newKeys = { ...apiKeys }
    delete newKeys[provider]
    setApiKeys(newKeys)
  }

  const clearAllApiKeys = () => {
    if (confirm("Are you sure you want to clear all API keys? This action cannot be undone.")) {
      Object.keys(apiKeys).forEach((provider) => {
        localStorage.removeItem(`apiKey_${provider}`)
      })
      setApiKeys({})
    }
  }

  const exportData = () => {
    const data = {
      user: user,
      apiKeys: Object.keys(apiKeys).reduce((acc: any, key) => {
        acc[key] = "***HIDDEN***"
        return acc
      }, {}),
      exportDate: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "neoncrm-settings.json"
    a.click()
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
                <Link href="/tasks" className="text-gray-300 hover:text-white transition-colors">
                  Tasks
                </Link>
                <Link href="/settings" className="text-white hover:text-purple-300 transition-colors">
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
            <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
            <p className="text-gray-300">Manage your account, API keys, and preferences</p>
          </motion.div>

          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="bg-white/10 border-white/20">
              <TabsTrigger value="profile" className="data-[state=active]:bg-white/20">
                <User className="w-4 h-4 mr-2" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="api-keys" className="data-[state=active]:bg-white/20">
                <Key className="w-4 h-4 mr-2" />
                API Keys
              </TabsTrigger>
              <TabsTrigger value="notifications" className="data-[state=active]:bg-white/20">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-white/20">
                <Shield className="w-4 h-4 mr-2" />
                Security
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card className="bg-white/10 backdrop-blur-md border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">Profile Information</CardTitle>
                    <CardDescription className="text-gray-300">
                      Update your personal information and preferences
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-white">
                          Full Name
                        </Label>
                        <Input id="name" defaultValue={user.name} className="bg-white/5 border-white/20 text-white" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-white">
                          Email
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          defaultValue={user.email}
                          className="bg-white/5 border-white/20 text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="role" className="text-white">
                        Role
                      </Label>
                      <div className="flex items-center space-x-2">
                        <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">{user.role}</Badge>
                        <span className="text-gray-400 text-sm">Contact admin to change role</span>
                      </div>
                    </div>

                    <Separator className="bg-white/20" />

                    <div className="flex justify-between">
                      <Button
                        onClick={exportData}
                        variant="outline"
                        className="bg-white/5 border-white/20 text-white hover:bg-white/10"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Export Data
                      </Button>
                      <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0">
                        Save Changes
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="api-keys">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <Card className="bg-white/10 backdrop-blur-md border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">API Key Management</CardTitle>
                    <CardDescription className="text-gray-300">
                      Manage your API keys for different service providers. Keys are stored locally in your browser.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-white font-medium">Configured API Keys ({Object.keys(apiKeys).length})</h3>
                        <Button
                          onClick={clearAllApiKeys}
                          variant="destructive"
                          size="sm"
                          disabled={Object.keys(apiKeys).length === 0}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Clear All
                        </Button>
                      </div>

                      {Object.keys(apiKeys).length === 0 ? (
                        <div className="text-center py-8">
                          <Key className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-300">No API keys configured yet</p>
                          <p className="text-gray-400 text-sm">Go to Tasks to configure your first API key</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {Object.entries(apiKeys).map(([provider, key]) => (
                            <Card key={provider} className="bg-white/5 border-white/10">
                              <CardContent className="p-4">
                                <div className="flex justify-between items-center">
                                  <div>
                                    <h4 className="text-white font-medium capitalize">{provider}</h4>
                                    <p className="text-gray-400 text-sm">Key: {(key as string).substring(0, 8)}...</p>
                                  </div>
                                  <Button
                                    onClick={() => clearApiKey(provider)}
                                    variant="ghost"
                                    size="sm"
                                    className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur-md border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">Security Notice</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-gray-300">
                      <p>🔒 Your API keys are stored locally in your browser's localStorage</p>
                      <p>🚫 API keys are never sent to our servers or stored in our database</p>
                      <p>⚠️ Clearing browser data will remove all saved API keys</p>
                      <p>🔄 You can reconfigure API keys anytime in the Tasks section</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="notifications">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card className="bg-white/10 backdrop-blur-md border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">Notification Preferences</CardTitle>
                    <CardDescription className="text-gray-300">
                      Configure how you want to receive notifications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-300">Notification settings coming soon...</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="security">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card className="bg-white/10 backdrop-blur-md border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">Security Settings</CardTitle>
                    <CardDescription className="text-gray-300">
                      Manage your account security and privacy
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-300">Security settings coming soon...</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
