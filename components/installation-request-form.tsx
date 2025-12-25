"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, MapPin, User, Phone, Mail, Clock, CheckCircle2 } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

export function InstallationRequestForm() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    district: "",
    ward: "",
    note: "",
    preferredDate: undefined as Date | undefined,
    preferredTime: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Save to localStorage or send to API
    const requestData = {
      ...formData,
      preferredDate: formData.preferredDate ? format(formData.preferredDate, "yyyy-MM-dd") : "",
      createdAt: new Date().toISOString(),
    }
    localStorage.setItem("installationRequest", JSON.stringify(requestData))

    setIsSubmitting(false)
    setIsSuccess(true)

    // Redirect after 3 seconds
    setTimeout(() => {
      router.push("/")
    }, 3000)
  }

  const handleChange = (field: string, value: string | Date | undefined) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (isSuccess) {
    return (
      <div className="container py-16 md:py-24 px-4 md:px-6 pl-[150px] md:pl-[150px] pr-[150px] md:pr-[150px]">
        <Card className="max-w-2xl mx-auto border-2 border-accent/50">
          <CardContent className="pt-12 pb-12 text-center space-y-6">
            <div className="flex justify-center">
              <div className="rounded-full bg-accent/20 p-6">
                <CheckCircle2 className="h-16 w-16 text-accent" />
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold">Yêu Cầu Đã Được Gửi Thành Công!</h2>
              <p className="text-muted-foreground text-lg">
                Chúng tôi đã nhận được yêu cầu lắp đặt của bạn. Nhân viên của chúng tôi sẽ liên hệ với bạn trong vòng 24 giờ để xác nhận và sắp xếp lịch hẹn.
              </p>
            </div>
            <div className="pt-4">
              <p className="text-sm text-muted-foreground">
                Bạn sẽ được chuyển về trang chủ trong giây lát...
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container py-16 md:py-24 px-4 md:px-6 pl-[150px] md:pl-[150px] pr-[150px] md:pr-[150px]">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">Yêu Cầu Lắp Đặt PC</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Điền thông tin của bạn để chúng tôi có thể sắp xếp nhân viên đến lắp đặt PC tại địa chỉ của bạn
          </p>
        </div>

        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-accent" />
              Thông Tin Khách Hàng
            </CardTitle>
            <CardDescription>
              Vui lòng điền đầy đủ thông tin để chúng tôi có thể liên hệ với bạn
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">
                    Họ và Tên <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="fullName"
                    required
                    value={formData.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    placeholder="Nguyễn Văn A"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">
                    Số Điện Thoại <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="0901234567"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">
                  Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="example@email.com"
                />
              </div>

              <div className="space-y-4 pt-4 border-t">
                <div className="flex items-center gap-2 text-lg font-semibold">
                  <MapPin className="h-5 w-5 text-accent" />
                  Địa Chỉ Lắp Đặt
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">
                    Địa Chỉ Chi Tiết <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="address"
                    required
                    value={formData.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    placeholder="Số nhà, tên đường..."
                    rows={3}
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">
                      Tỉnh/Thành Phố <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="city"
                      required
                      value={formData.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      placeholder="Hồ Chí Minh"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="district">
                      Quận/Huyện <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="district"
                      required
                      value={formData.district}
                      onChange={(e) => handleChange("district", e.target.value)}
                      placeholder="Quận 1"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ward">
                      Phường/Xã <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="ward"
                      required
                      value={formData.ward}
                      onChange={(e) => handleChange("ward", e.target.value)}
                      placeholder="Phường Bến Nghé"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t">
                <div className="flex items-center gap-2 text-lg font-semibold">
                  <Clock className="h-5 w-5 text-accent" />
                  Thời Gian Mong Muốn
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>
                      Ngày Mong Muốn <span className="text-destructive">*</span>
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !formData.preferredDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {formData.preferredDate ? (
                            format(formData.preferredDate, "dd/MM/yyyy")
                          ) : (
                            <span>Chọn ngày</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={formData.preferredDate}
                          onSelect={(date) => handleChange("preferredDate", date)}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="preferredTime">
                      Khung Giờ Mong Muốn <span className="text-destructive">*</span>
                    </Label>
                    <select
                      id="preferredTime"
                      required
                      value={formData.preferredTime}
                      onChange={(e) => handleChange("preferredTime", e.target.value)}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <option value="">Chọn khung giờ</option>
                      <option value="08:00-12:00">Sáng (8:00 - 12:00)</option>
                      <option value="13:00-17:00">Chiều (13:00 - 17:00)</option>
                      <option value="18:00-20:00">Tối (18:00 - 20:00)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t">
                <Label htmlFor="note">Ghi Chú Thêm (Tùy chọn)</Label>
                <Textarea
                  id="note"
                  value={formData.note}
                  onChange={(e) => handleChange("note", e.target.value)}
                  placeholder="Bất kỳ yêu cầu đặc biệt nào hoặc thông tin bổ sung..."
                  rows={4}
                />
              </div>

              <div className="flex gap-4 pt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  className="flex-1"
                >
                  Hủy
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1"
                  size="lg"
                >
                  {isSubmitting ? "Đang gửi..." : "Gửi Yêu Cầu"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

