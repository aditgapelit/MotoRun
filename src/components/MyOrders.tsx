import { useState } from "react";
import { 
  X, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Calendar,
  MapPin,
  Phone,
  CreditCard,
  FileText,
  ChevronRight
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface MyOrdersProps {
  onClose: () => void;
}

const ordersData = [
  {
    id: "ORD-2024-001",
    motorName: "Honda Beat",
    motorImage: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMSERUSERIVFhEWFxUWFxUVFhcTFxcXGBUYFhYWGxoYHiggGB0lHxUVITEiJikvLi8uFyAzODMtNygtLisBCgoKDg0OGhAQGDElICYtNTEvNy8wNSwrLTcvLS0tNzcxKzctKzctLSsyLS4rLTcvNi8tNS03KystLSs1MC01K//AABEIAN4A4wMBIgACEQEDEQH/xAAcAAEAAgIDAQAAAAAAAAAAAAAABgcEBQEDCAL/xABFEAACAgECAwYCBgcFBQkAAAABAgADEQQhBRIxBgcTQVFhInEyQoGRobEjUmJygpLwFCSiwdEIM0NTshUXNERztMLD4f/EABoBAQADAQEBAAAAAAAAAAAAAAABAgQDBgX/xAAtEQEAAgIBAwEGBQUAAAAAAAAAAQIDEQQSITFRBUFhobHwInHR4fETFCMyQv/aAAwDAQACEQMRAD8AvGIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIlJcT749Wl1iLp6EVHZOV/EZwVYqQxDAZGMHA6jzgXbEh/YXt1XrxyMAmoAzyg5Vh5lc7/Z+cmEBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAStu33daussbU6V1r1D7uj58Ow4xnIya22GSAQfTJJlkxAprsj3VazTWDUWX1o9ZDpVWWbxCpDBHsKjkVsYPKCcHPtLc4drFurWxMgHOQdmVgSrIw8mVgVI9QZru0/aajQIr3lvjJCogBZsDJIBIGBtk58x6yGcH70dGjOrJqAr22WBvDUhVYg/EA5bqW6A9YFmz4vtCKzscKoLE+gAyTIDb3p0G3loqaylW5bLObkYepWsjJHzK5x7iSji+rqu4ffYr81L6e08yYY8prOce/sYGu7G9u9PxE8tYZLeQ2eG2CeQMFJOOhBZcj9odZKpX/dR2Gs4ct1upKHUXcowh5glaZwucDckknAxsPSWBAREQEREBERAREQEREBERAREQEREBERAREQEREDh84OOvlnbeVcOM9pCzgaGoANsT4ajGB0zecj3lpRAoDtjo+I6iwNxKzT6chCqZc52POcCkO3Qkk7ZCj0kd492cTTaJbjqlutfkas112YZCxAJd2AI3P1SxwPIT0N2s7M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",
    plateNumber: "AB 1234 XY",
    bookingDate: "2024-01-15",
    rentalPeriod: "3 hari",
    startDate: "2024-01-20",
    endDate: "2024-01-23",
    status: "active",
    totalPrice: "Rp 210.000",
    deposit: "Rp 500.000",
    pickupLocation: "MotoRun Jogja - Malioboro",
    paymentMethod: "BCA Virtual Account",
  },
  {
    id: "ORD-2024-002",
    motorName: "Yamaha NMAX",
    motorImage: "data:image/jpeg;base64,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",
    plateNumber: "AB 5678 CD",
    bookingDate: "2024-01-10",
    rentalPeriod: "2 hari",
    startDate: "2024-01-12",
    endDate: "2024-01-14",
    status: "completed",
    totalPrice: "Rp 300.000",
    deposit: "Rp 500.000 (Dikembalikan)",
    pickupLocation: "MotoRun Jogja - Malioboro",
    paymentMethod: "OVO",
  },
  {
    id: "ORD-2024-003",
    motorName: "Honda PCX",
    motorImage: "data:image/jpeg;base64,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",
    plateNumber: "AB 9012 EF",
    bookingDate: "2024-01-05",
    rentalPeriod: "1 hari",
    startDate: "2024-01-08",
    endDate: "2024-01-09",
    status: "pending",
    totalPrice: "Rp 160.000",
    deposit: "Rp 500.000",
    pickupLocation: "MotoRun Jogja - Malioboro",
    paymentMethod: "Transfer Bank BCA",
  },
];

export function MyOrders({ onClose }: MyOrdersProps) {
  const [selectedOrder, setSelectedOrder] = useState<typeof ordersData[0] | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-600";
      case "completed":
        return "bg-blue-600";
      case "pending":
        return "bg-yellow-600";
      default:
        return "bg-gray-600";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="w-4 h-4" />;
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      case "pending":
        return <Clock className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Sedang Berjalan";
      case "completed":
        return "Selesai";
      case "pending":
        return "Menunggu Pembayaran";
      default:
        return status;
    }
  };

  const activeOrders = ordersData.filter(o => o.status === "active");
  const pendingOrders = ordersData.filter(o => o.status === "pending");
  const completedOrders = ordersData.filter(o => o.status === "completed");

  if (selectedOrder) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center">
        <div className="bg-white w-full md:max-w-3xl md:rounded-2xl rounded-t-3xl max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-gradient-to-br from-red-900 to-red-800 text-white p-6 rounded-t-3xl md:rounded-t-2xl z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 hover:bg-white/20 rounded-full transition"
                >
                  <X className="w-6 h-6" />
                </button>
                <div>
                  <h2 className="text-2xl">Detail Pesanan</h2>
                  <p className="text-sm text-red-100">{selectedOrder.id}</p>
                </div>
              </div>
              <Badge className={getStatusColor(selectedOrder.status)}>
                {getStatusIcon(selectedOrder.status)}
                <span className="ml-1">{getStatusText(selectedOrder.status)}</span>
              </Badge>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {/* Motor Info */}
            <Card className="p-4">
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                  <ImageWithFallback
                    src={selectedOrder.motorImage}
                    alt={selectedOrder.motorName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl mb-1">{selectedOrder.motorName}</h3>
                  <p className="text-sm text-gray-600">Plat: {selectedOrder.plateNumber}</p>
                  <div className="mt-2">
                    <p className="text-2xl text-red-700">{selectedOrder.totalPrice}</p>
                    <p className="text-xs text-gray-500">{selectedOrder.rentalPeriod}</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Rental Period */}
            <Card className="p-4">
              <h3 className="flex items-center gap-2 mb-3">
                <Calendar className="w-5 h-5 text-red-700" />
                Periode Rental
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Mulai</p>
                  <p className="text-sm">{new Date(selectedOrder.startDate).toLocaleDateString('id-ID', { 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Selesai</p>
                  <p className="text-sm">{new Date(selectedOrder.endDate).toLocaleDateString('id-ID', { 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}</p>
                </div>
              </div>
            </Card>

            {/* Pickup Location */}
            <Card className="p-4">
              <h3 className="flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-red-700" />
                Lokasi Pengambilan
              </h3>
              <p className="text-sm">{selectedOrder.pickupLocation}</p>
              <Button variant="outline" size="sm" className="mt-3 w-full">
                <MapPin className="w-4 h-4 mr-2" />
                Lihat di Peta
              </Button>
            </Card>

            {/* Payment Info */}
            <Card className="p-4">
              <h3 className="flex items-center gap-2 mb-3">
                <CreditCard className="w-5 h-5 text-red-700" />
                Informasi Pembayaran
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Metode Pembayaran:</span>
                  <span>{selectedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total Pembayaran:</span>
                  <span className="text-red-700">{selectedOrder.totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Deposit:</span>
                  <span>{selectedOrder.deposit}</span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t">
                  <span className="text-gray-600">Tanggal Booking:</span>
                  <span>{new Date(selectedOrder.bookingDate).toLocaleDateString('id-ID')}</span>
                </div>
              </div>
            </Card>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="gap-2">
                <Phone className="w-4 h-4" />
                Hubungi CS
              </Button>
              <Button className="gap-2 bg-red-900 hover:bg-red-800">
                <FileText className="w-4 h-4" />
                Download Invoice
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center">
      <div className="bg-white w-full md:max-w-3xl md:rounded-2xl rounded-t-3xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-br from-red-900 to-red-800 text-white p-6 rounded-t-3xl md:rounded-t-2xl z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl">Pesanan Saya</h2>
                <p className="text-sm text-red-100">Riwayat & Status Rental</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <Tabs defaultValue="active" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="active">
                Aktif ({activeOrders.length})
              </TabsTrigger>
              <TabsTrigger value="pending">
                Pending ({pendingOrders.length})
              </TabsTrigger>
              <TabsTrigger value="completed">
                Selesai ({completedOrders.length})
              </TabsTrigger>
            </TabsList>

            {/* Active Orders */}
            <TabsContent value="active" className="space-y-4">
              {activeOrders.length > 0 ? (
                activeOrders.map((order) => (
                  <Card 
                    key={order.id} 
                    className="p-4 cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <div className="flex gap-4">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <ImageWithFallback
                          src={order.motorImage}
                          alt={order.motorName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg">{order.motorName}</h3>
                            <p className="text-xs text-gray-500">{order.id}</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                        <div className="flex items-center gap-2 text-sm mb-2">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-600">{order.rentalPeriod}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <Badge className={getStatusColor(order.status)}>
                            {getStatusText(order.status)}
                          </Badge>
                          <span className="text-red-700">{order.totalPrice}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">Tidak ada pesanan aktif</p>
                </div>
              )}
            </TabsContent>

            {/* Pending Orders */}
            <TabsContent value="pending" className="space-y-4">
              {pendingOrders.length > 0 ? (
                pendingOrders.map((order) => (
                  <Card 
                    key={order.id} 
                    className="p-4 cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <div className="flex gap-4">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <ImageWithFallback
                          src={order.motorImage}
                          alt={order.motorName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg">{order.motorName}</h3>
                            <p className="text-xs text-gray-500">{order.id}</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                        <div className="flex items-center gap-2 text-sm mb-2">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-600">{order.rentalPeriod}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <Badge className={getStatusColor(order.status)}>
                            {getStatusText(order.status)}
                          </Badge>
                          <span className="text-red-700">{order.totalPrice}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">Tidak ada pesanan pending</p>
                </div>
              )}
            </TabsContent>

            {/* Completed Orders */}
            <TabsContent value="completed" className="space-y-4">
              {completedOrders.length > 0 ? (
                completedOrders.map((order) => (
                  <Card 
                    key={order.id} 
                    className="p-4 cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <div className="flex gap-4">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <ImageWithFallback
                          src={order.motorImage}
                          alt={order.motorName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg">{order.motorName}</h3>
                            <p className="text-xs text-gray-500">{order.id}</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                        <div className="flex items-center gap-2 text-sm mb-2">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-600">{order.rentalPeriod}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <Badge className={getStatusColor(order.status)}>
                            {getStatusText(order.status)}
                          </Badge>
                          <span className="text-red-700">{order.totalPrice}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">Belum ada pesanan selesai</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}