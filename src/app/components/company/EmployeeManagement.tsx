import { useState } from 'react';
import {
  Search,
  Plus,
  Upload,
  Download,
  Filter,
  MoreVertical,
  CheckCircle,
  XCircle,
  Clock,
  Mail,
  Trash2,
  Edit,
  UserPlus
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import {
  AddEmployeeModal,
  ImportCSVModal,
  EditEmployeeModal,
  DeleteConfirmModal
} from './EmployeeModals';

interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  status: 'active' | 'pending' | 'inactive';
  sessionsUsed: number;
  sessionsLimit: number;
  joinedDate: string;
  lastActivity?: string;
}

export function EmployeeManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  // Mock data with state
  const [employees, setEmployees] = useState<Employee[]>([
    { 
      id: 1, 
      name: 'Maria Silva', 
      email: 'maria.silva@empresa.com', 
      department: 'Tecnologia',
      status: 'active',
      sessionsUsed: 3,
      sessionsLimit: 8,
      joinedDate: '2024-01-15',
      lastActivity: '2 dias atrás'
    },
    { 
      id: 2, 
      name: 'João Santos', 
      email: 'joao.santos@empresa.com', 
      department: 'Marketing',
      status: 'active',
      sessionsUsed: 1,
      sessionsLimit: 8,
      joinedDate: '2024-02-01',
      lastActivity: '1 semana atrás'
    },
    { 
      id: 3, 
      name: 'Ana Costa', 
      email: 'ana.costa@empresa.com', 
      department: 'RH',
      status: 'pending',
      sessionsUsed: 0,
      sessionsLimit: 8,
      joinedDate: '2024-03-10'
    },
    { 
      id: 4, 
      name: 'Pedro Lima', 
      email: 'pedro.lima@empresa.com', 
      department: 'Vendas',
      status: 'active',
      sessionsUsed: 5,
      sessionsLimit: 8,
      joinedDate: '2024-01-20',
      lastActivity: '3 horas atrás'
    },
    { 
      id: 5, 
      name: 'Carla Mendes', 
      email: 'carla.mendes@empresa.com', 
      department: 'Tecnologia',
      status: 'inactive',
      sessionsUsed: 2,
      sessionsLimit: 8,
      joinedDate: '2023-11-05',
      lastActivity: '2 meses atrás'
    },
  ]);

  const departments = ['Tecnologia', 'Marketing', 'RH', 'Vendas', 'Financeiro'];

  // CRUD Operations
  const handleAddEmployee = (newEmp: { 
    name: string; 
    email: string; 
    department: string;
    phone: string;
    birthDate: string;
    cpf: string;
  }) => {
    const employee: Employee = {
      id: Math.max(...employees.map(e => e.id), 0) + 1,
      name: newEmp.name,
      email: newEmp.email,
      department: newEmp.department,
      status: 'pending',
      sessionsUsed: 0,
      sessionsLimit: 8,
      joinedDate: new Date().toISOString().split('T')[0],
    };
    setEmployees([...employees, employee]);
  };

  const handleEditEmployee = (updatedEmp: { 
    name: string; 
    email: string; 
    department: string;
    phone: string;
    birthDate: string;
    cpf: string;
  }) => {
    if (!selectedEmployee) return;
    setEmployees(employees.map(emp => 
      emp.id === selectedEmployee.id 
        ? { ...emp, name: updatedEmp.name, email: updatedEmp.email, department: updatedEmp.department }
        : emp
    ));
  };

  const handleDeleteEmployee = () => {
    if (!selectedEmployee) return;
    setEmployees(employees.filter(emp => emp.id !== selectedEmployee.id));
    setSelectedEmployee(null);
  };

  const handleImportCSV = (file: File) => {
    // Mock CSV import - in real app, parse CSV and add employees
    console.log('Importing CSV:', file.name);
    
    // Simulate adding employees from CSV
    const newEmployees: Employee[] = [
      {
        id: Math.max(...employees.map(e => e.id), 0) + 1,
        name: 'Carlos Silva',
        email: 'carlos.silva@empresa.com',
        department: 'Tecnologia',
        status: 'pending',
        sessionsUsed: 0,
        sessionsLimit: 8,
        joinedDate: new Date().toISOString().split('T')[0],
      },
      {
        id: Math.max(...employees.map(e => e.id), 0) + 2,
        name: 'Juliana Souza',
        email: 'juliana.souza@empresa.com',
        department: 'Marketing',
        status: 'pending',
        sessionsUsed: 0,
        sessionsLimit: 8,
        joinedDate: new Date().toISOString().split('T')[0],
      },
    ];
    setEmployees([...employees, ...newEmployees]);
  };

  const handleResendInvite = (employee: Employee) => {
    console.log('Resending invite to:', employee.email);
    // Show success toast/notification
  };

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         emp.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = filterDepartment === 'all' || emp.department === filterDepartment;
    const matchesStatus = filterStatus === 'all' || emp.status === filterStatus;
    return matchesSearch && matchesDept && matchesStatus;
  });

  const stats = {
    total: employees.length,
    active: employees.filter(e => e.status === 'active').length,
    pending: employees.filter(e => e.status === 'pending').length,
    inactive: employees.filter(e => e.status === 'inactive').length,
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-foreground leading-[40px] tracking-[-0.022em] mb-2">
          Gestão de Colaboradores
        </h1>
        <p className="text-sm text-muted-foreground leading-[22px] tracking-[-0.011em]">
          Gerencie os acessos e acompanhe a utilização do benefício
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-card rounded-xl p-5 border border-border">
          <p className="text-xs text-muted-foreground mb-1">Total</p>
          <p className="text-3xl font-semibold text-foreground">{stats.total}</p>
        </div>
        <div className="bg-card rounded-xl p-5 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle className="w-4 h-4 text-primary" />
            <p className="text-xs text-muted-foreground">Ativos</p>
          </div>
          <p className="text-3xl font-semibold text-primary">{stats.active}</p>
        </div>
        <div className="bg-card rounded-xl p-5 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-warning" />
            <p className="text-xs text-muted-foreground">Pendentes</p>
          </div>
          <p className="text-3xl font-semibold text-warning">{stats.pending}</p>
        </div>
        <div className="bg-card rounded-xl p-5 border border-border">
          <div className="flex items-center gap-2 mb-1">
            <XCircle className="w-4 h-4 text-[#94A3B8]" />
            <p className="text-xs text-muted-foreground">Inativos</p>
          </div>
          <p className="text-3xl font-semibold text-[#94A3B8]">{stats.inactive}</p>
        </div>
      </div>

      {/* Actions and Filters */}
      <div className="bg-card rounded-2xl p-6 border border-border mb-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-6">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nome ou e-mail..."
              className="h-[44px] pl-11 pr-4 bg-background border-border rounded-lg text-sm text-foreground placeholder:text-[#94A3B8] focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setShowImportModal(true)}
              className="h-[44px] px-4 border-border text-foreground-secondary rounded-lg text-sm font-medium hover:bg-background transition-all"
            >
              <Upload className="w-4 h-4" />
              Importar CSV
            </Button>
            <Button
              onClick={() => setShowAddModal(true)}
              className="h-[44px] px-5 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-all shadow-md shadow-primary/20"
            >
              <Plus className="w-4 h-4" />
              Adicionar Colaborador
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-medium">Filtros:</span>
          </div>

          {/* Department Filter */}
          <select
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
            className="h-[36px] px-3 bg-background border border-border rounded-sm text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring"
          >
            <option value="all">Todos os departamentos</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="h-[36px] px-3 bg-background border border-border rounded-sm text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring"
          >
            <option value="all">Todos os status</option>
            <option value="active">Ativos</option>
            <option value="pending">Pendentes</option>
            <option value="inactive">Inativos</option>
          </select>

          {(filterDepartment !== 'all' || filterStatus !== 'all') && (
            <Button
              variant="link"
              onClick={() => {
                setFilterDepartment('all');
                setFilterStatus('all');
              }}
              className="text-xs text-primary font-medium hover:underline"
            >
              Limpar filtros
            </Button>
          )}
        </div>
      </div>

      {/* Employees Table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-background">
                <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Colaborador
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Departamento
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Sessões
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Última Atividade
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="hover:bg-background transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {employee.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {employee.email}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-sm text-xs font-medium bg-secondary text-foreground-secondary">
                      {employee.department}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-xs font-medium ${
                      employee.status === 'active'
                        ? 'bg-primary-lightest text-[#059669]'
                        : employee.status === 'pending'
                        ? 'bg-warning-light text-[#D97706]'
                        : 'bg-secondary text-muted-foreground'
                    }`}>
                      {employee.status === 'active' && <CheckCircle className="w-3 h-3" />}
                      {employee.status === 'pending' && <Clock className="w-3 h-3" />}
                      {employee.status === 'inactive' && <XCircle className="w-3 h-3" />}
                      {employee.status === 'active' ? 'Ativo' : employee.status === 'pending' ? 'Pendente' : 'Inativo'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 max-w-[100px]">
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${(employee.sessionsUsed / employee.sessionsLimit) * 100}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {employee.sessionsUsed}/{employee.sessionsLimit}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-muted-foreground">
                      {employee.lastActivity || 'Nunca'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {employee.status === 'pending' && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="p-2 text-primary hover:bg-primary-lightest rounded-sm"
                          title="Enviar convite"
                          onClick={() => handleResendInvite(employee)}
                        >
                          <Mail className="w-4 h-4" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="p-2 text-muted-foreground hover:bg-secondary rounded-sm"
                        title="Editar"
                        onClick={() => {
                          setSelectedEmployee(employee);
                          setShowEditModal(true);
                        }}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="p-2 text-destructive hover:bg-red-50 rounded-sm"
                        title="Remover"
                        onClick={() => {
                          setSelectedEmployee(employee);
                          setShowDeleteModal(true);
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredEmployees.length === 0 && (
          <div className="py-12 text-center">
            <Search className="w-12 h-12 text-[#94A3B8] mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">
              Nenhum colaborador encontrado
            </p>
          </div>
        )}
      </div>

      {/* Modals would go here */}
      {showAddModal && (
        <AddEmployeeModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddEmployee}
        />
      )}
      {showImportModal && (
        <ImportCSVModal
          onClose={() => setShowImportModal(false)}
          onImport={handleImportCSV}
        />
      )}
      {selectedEmployee && (
        <EditEmployeeModal
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          employee={selectedEmployee}
          onSave={handleEditEmployee}
        />
      )}
      {selectedEmployee && (
        <DeleteConfirmModal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          employeeName={selectedEmployee.name}
          onConfirm={handleDeleteEmployee}
        />
      )}
    </div>
  );
}