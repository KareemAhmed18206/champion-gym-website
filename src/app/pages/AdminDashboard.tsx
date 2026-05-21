import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Users,
  UserPlus,
  Gift,
  Pause,
  Play,
  Ban,
  CheckCircle,
  TrendingUp,
  DollarSign,
  Calendar,
  Search,
  Award,
  Ticket
} from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

interface Member {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  subscription: {
    plan: string;
    status: string;
    endDate: string;
    pausedDays: number;
  };
  totalSpent: number;
}

export function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [members, setMembers] = useState<Member[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [guestPassEmail, setGuestPassEmail] = useState('');
  const [discountAmount, setDiscountAmount] = useState('');
  const [newMembershipPlan, setNewMembershipPlan] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }

    // Load mock members data
    const mockMembers: Member[] = [
      {
        id: '1',
        name: 'Ahmed Hassan',
        email: 'ahmed@example.com',
        joinDate: '2024-01-15',
        subscription: {
          plan: 'annual',
          status: 'active',
          endDate: '2025-01-15',
          pausedDays: 2,
        },
        totalSpent: 4200,
      },
      {
        id: '2',
        name: 'Sarah Mohamed',
        email: 'sarah@example.com',
        joinDate: '2024-06-20',
        subscription: {
          plan: 'quarterly',
          status: 'active',
          endDate: '2024-09-20',
          pausedDays: 0,
        },
        totalSpent: 1300,
      },
      {
        id: '3',
        name: 'Omar Ali',
        email: 'omar@example.com',
        joinDate: '2024-07-10',
        subscription: {
          plan: 'monthly',
          status: 'paused',
          endDate: '2024-08-10',
          pausedDays: 5,
        },
        totalSpent: 1000,
      },
      {
        id: '4',
        name: 'Fatma Khalil',
        email: 'fatma@example.com',
        joinDate: '2024-05-01',
        subscription: {
          plan: 'semi-annual',
          status: 'active',
          endDate: '2024-11-01',
          pausedDays: 1,
        },
        totalSpent: 2400,
      },
      {
        id: '5',
        name: 'Mahmoud Said',
        email: 'mahmoud@example.com',
        joinDate: '2024-08-01',
        subscription: {
          plan: 'two-month',
          status: 'active',
          endDate: '2024-10-01',
          pausedDays: 0,
        },
        totalSpent: 900,
      },
    ];

    setMembers(mockMembers);
  }, [user, navigate]);

  const filteredMembers = members.filter(
    (member) =>
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeMembers = members.filter((m) => m.subscription.status === 'active').length;
  const totalRevenue = members.reduce((sum, m) => sum + m.totalSpent, 0);
  const pausedMembers = members.filter((m) => m.subscription.status === 'paused').length;

  const handlePauseMembership = (memberId: string) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === memberId
          ? { ...m, subscription: { ...m.subscription, status: 'paused' } }
          : m
      )
    );
    toast.success('Membership paused successfully');
  };

  const handleResumeMembership = (memberId: string) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === memberId
          ? { ...m, subscription: { ...m.subscription, status: 'active' } }
          : m
      )
    );
    toast.success('Membership resumed successfully');
  };

  const handleGrantFreeAccess = (memberId: string) => {
    toast.success('Free membership granted for 1 month');
  };

  const handleGuestPass = () => {
    if (!guestPassEmail) {
      toast.error('Please enter guest email');
      return;
    }
    toast.success(`Guest pass sent to ${guestPassEmail}`);
    setGuestPassEmail('');
  };

  const handleApplyDiscount = () => {
    if (!selectedMember || !discountAmount) {
      toast.error('Please select a member and enter discount amount');
      return;
    }
    toast.success(`${discountAmount}% discount applied to ${selectedMember.name}`);
    setDiscountAmount('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-gray-400 text-lg">Manage members and subscriptions</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border-blue-400/50 p-6">
              <Users className="w-8 h-8 text-blue-400 mb-2" />
              <h3 className="text-3xl font-bold mb-1">{members.length}</h3>
              <p className="text-gray-400">Total Members</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 border-green-400/50 p-6">
              <CheckCircle className="w-8 h-8 text-green-400 mb-2" />
              <h3 className="text-3xl font-bold mb-1">{activeMembers}</h3>
              <p className="text-gray-400">Active Subscriptions</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border-yellow-400/50 p-6">
              <DollarSign className="w-8 h-8 text-yellow-400 mb-2" />
              <h3 className="text-3xl font-bold mb-1">{totalRevenue.toLocaleString()}</h3>
              <p className="text-gray-400">Total Revenue (EGP)</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-purple-400/50 p-6">
              <Pause className="w-8 h-8 text-purple-400 mb-2" />
              <h3 className="text-3xl font-bold mb-1">{pausedMembers}</h3>
              <p className="text-gray-400">Paused Memberships</p>
            </Card>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-yellow-400/20 p-6">
            <h2 className="text-2xl font-bold mb-4 text-yellow-400">Quick Actions</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {/* Guest Pass */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-blue-400/50">
                    <Ticket className="w-4 h-4 mr-2" />
                    Create Guest Pass
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-900 border-gray-700">
                  <DialogHeader>
                    <DialogTitle className="text-yellow-400">Create Guest Pass</DialogTitle>
                    <DialogDescription>
                      Send a free one-time guest invitation to a friend or family member.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="guest-email">Guest Email</Label>
                      <Input
                        id="guest-email"
                        type="email"
                        placeholder="guest@example.com"
                        value={guestPassEmail}
                        onChange={(e) => setGuestPassEmail(e.target.value)}
                        className="bg-gray-800 border-gray-700"
                      />
                    </div>
                    <Button
                      onClick={handleGuestPass}
                      className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black"
                    >
                      Send Guest Pass
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Discount */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-lg hover:shadow-green-400/50">
                    <Gift className="w-4 h-4 mr-2" />
                    Apply Discount
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-900 border-gray-700">
                  <DialogHeader>
                    <DialogTitle className="text-yellow-400">Apply Member Discount</DialogTitle>
                    <DialogDescription>
                      Offer special discounts to loyal or premium members.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="member-select">Select Member</Label>
                      <Select onValueChange={(value) => setSelectedMember(members.find(m => m.id === value) || null)}>
                        <SelectTrigger className="bg-gray-800 border-gray-700">
                          <SelectValue placeholder="Choose a member" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700">
                          {members.map((member) => (
                            <SelectItem key={member.id} value={member.id}>
                              {member.name} - {member.email}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="discount">Discount Percentage</Label>
                      <Input
                        id="discount"
                        type="number"
                        placeholder="10"
                        value={discountAmount}
                        onChange={(e) => setDiscountAmount(e.target.value)}
                        className="bg-gray-800 border-gray-700"
                      />
                    </div>
                    <Button
                      onClick={handleApplyDiscount}
                      className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black"
                    >
                      Apply Discount
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Free Membership */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:shadow-purple-400/50">
                    <Award className="w-4 h-4 mr-2" />
                    Grant Free Access
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-900 border-gray-700">
                  <DialogHeader>
                    <DialogTitle className="text-yellow-400">Grant Free Membership</DialogTitle>
                    <DialogDescription>
                      Give a member free access for a specified period.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="free-member">Select Member</Label>
                      <Select onValueChange={(value) => setSelectedMember(members.find(m => m.id === value) || null)}>
                        <SelectTrigger className="bg-gray-800 border-gray-700">
                          <SelectValue placeholder="Choose a member" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700">
                          {members.map((member) => (
                            <SelectItem key={member.id} value={member.id}>
                              {member.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="free-plan">Plan Type</Label>
                      <Select value={newMembershipPlan} onValueChange={setNewMembershipPlan}>
                        <SelectTrigger className="bg-gray-800 border-gray-700">
                          <SelectValue placeholder="Select plan" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-800 border-gray-700">
                          <SelectItem value="monthly">Monthly (Free)</SelectItem>
                          <SelectItem value="quarterly">Quarterly (Free)</SelectItem>
                          <SelectItem value="annual">Annual (Free)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button
                      onClick={() => selectedMember && handleGrantFreeAccess(selectedMember.id)}
                      className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black"
                    >
                      Grant Free Access
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </Card>
        </motion.div>

        {/* Members Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-yellow-400/20 p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
              <h2 className="text-2xl font-bold text-yellow-400">All Members</h2>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search members..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-700 border-gray-600"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-700">
                    <TableHead className="text-gray-400">Name</TableHead>
                    <TableHead className="text-gray-400">Email</TableHead>
                    <TableHead className="text-gray-400">Plan</TableHead>
                    <TableHead className="text-gray-400">Status</TableHead>
                    <TableHead className="text-gray-400">End Date</TableHead>
                    <TableHead className="text-gray-400">Pause Days</TableHead>
                    <TableHead className="text-gray-400">Total Spent</TableHead>
                    <TableHead className="text-gray-400">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMembers.map((member) => (
                    <TableRow key={member.id} className="border-gray-700">
                      <TableCell className="font-medium">{member.name}</TableCell>
                      <TableCell className="text-gray-400">{member.email}</TableCell>
                      <TableCell className="capitalize">{member.subscription.plan.replace('-', ' ')}</TableCell>
                      <TableCell>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-bold ${
                            member.subscription.status === 'active'
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}
                        >
                          {member.subscription.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-gray-400">
                        {new Date(member.subscription.endDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-gray-400">
                        {member.subscription.pausedDays} / 7
                      </TableCell>
                      <TableCell className="text-gray-400">{member.totalSpent} EGP</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {member.subscription.status === 'active' ? (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handlePauseMembership(member.id)}
                              className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
                            >
                              <Pause className="w-3 h-3" />
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleResumeMembership(member.id)}
                              className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black"
                            >
                              <Play className="w-3 h-3" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
