import { useState } from 'react';
import {
  Search,
  Plus,
  Briefcase,
  Users,
  Edit,
  Trash2,
  MoreVertical,
  X
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface Department {
  id: number;
  name: string;
  description: string;
  employeeCount: number;
  manager: string;
  color: string;
}

export function DepartmentManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);

  const [departments, setDepartments] = useState<Department[]>([
    { 
      id: 1, 
      name: 'Tecnologia', 
      description: 'Desenvolvimento e infraestrutura',
      employeeCount: 85, 
      manager: 'João Silva',
      color: '#3B82F6'
    },
    { 
      id: 2, 
      name: 'Marketing', 
      description: 'Marketing digital e comunicação',
      employeeCount: 42, 
      manager: 'Maria Santos',
      color: '#8B5CF6'
    },
    { 
      id: 3, 
      name: 'RH', 
      description: 'Recursos humanos e gestão de pessoas',
      employeeCount: 18, 
      manager: 'Ana Costa',
      color: '#10B981'
    },
    { 
      id: 4, 
      name: 'Vendas', 
      description: 'Equipe comercial e relacionamento com clientes',
      employeeCount: 65, 
      manager: 'Pedro Lima',
      color: '#F59E0B'
    },
    { 
      id: 5, 
      name: 'Financeiro', 
      description: 'Controladoria e finanças',
      employeeCount: 35, 
      manager: 'Carlos Mendes',
      color: '#EF4444'
    },
  ]);

  const filteredDepartments = departments.filter(dept =>
    dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dept.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddDepartment = (newDept: { name: string; description: string; manager: string; color: string }) => {
    const department: Department = {
      id: Math.max(...departments.map(d => d.id), 0) + 1,
      name: newDept.name,
      description: newDept.description,
      employeeCount: 0,
      manager: newDept.manager,
      color: newDept.color
    };
    setDepartments([...departments, department]);
  };

  const handleEditDepartment = (updatedDept: { name: string; description: string; manager: string; color: string }) => {
    if (!selectedDepartment) return;
    setDepartments(departments.map(dept =>
      dept.id === selectedDepartment.id
        ? { ...dept, ...updatedDept }
        : dept
    ));
  };

  const handleDeleteDepartment = () => {
    if (!selectedDepartment) return;
    setDepartments(departments.filter(dept => dept.id !== selectedDepartment.id));
    setSelectedDepartment(null);
  };

  const stats = {
    total: departments.length,
    totalEmployees: departments.reduce((sum, dept) => sum + dept.employeeCount, 0),
    avgEmployees: Math.round(departments.reduce((sum, dept) => sum + dept.employeeCount, 0) / departments.length),
    largest: departments.reduce((max, dept) => dept.employeeCount > max.employeeCount ? dept : max, departments[0])
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-foreground leading-[40px] tracking-[-0.022em] mb-2">
          Gestão de Departamentos
        </h1>
        <p className="text-sm text-muted-foreground leading-[22px] tracking-[-0.011em]">
          Organize colaboradores por departamento e acompanhe métricas
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-card rounded-xl p-5 border border-border">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 bg-info-light rounded-lg flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-info" />
            </div>
          </div>
          <p className="text-xs text-muted-foreground mb-1">Total de Departamentos</p>
          <p className="text-3xl font-semibold text-foreground">{stats.total}</p>
        </div>

        <div className="bg-card rounded-xl p-5 border border-border">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 bg-primary-lightest rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
          </div>
          <p className="text-xs text-muted-foreground mb-1">Total de Colaboradores</p>
          <p className="text-3xl font-semibold text-foreground">{stats.totalEmployees}</p>
        </div>

        <div className="bg-card rounded-xl p-5 border border-border">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 bg-warning-light rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-warning" />
            </div>
          </div>
          <p className="text-xs text-muted-foreground mb-1">Média por Departamento</p>
          <p className="text-3xl font-semibold text-foreground">{stats.avgEmployees}</p>
        </div>

        <div className="bg-card rounded-xl p-5 border border-border">
          <div className="flex items-start justify-between mb-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${stats.largest?.color}20` }}
            >
              <Briefcase className="w-5 h-5" style={{ color: stats.largest?.color }} />
            </div>
          </div>
          <p className="text-xs text-muted-foreground mb-1">Maior Departamento</p>
          <p className="text-lg font-semibold text-foreground">{stats.largest?.name}</p>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="bg-card rounded-xl p-4 border border-border mb-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
            <Input
              type="text"
              placeholder="Buscar departamento..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-[44px] pl-11 pr-4 bg-background border-border rounded-md text-sm focus:ring-2 focus:ring-ring/20 focus:border-ring"
            />
          </div>
          <Button
            onClick={() => setShowAddModal(true)}
            className="h-[44px] px-5 bg-primary text-white rounded-md text-sm font-semibold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
          >
            <Plus className="w-4 h-4" />
            Novo Departamento
          </Button>
        </div>
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDepartments.map((dept) => (
          <div
            key={dept.id}
            className="bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${dept.color}15` }}
              >
                <Briefcase className="w-6 h-6" style={{ color: dept.color }} />
              </div>
              <div className="relative">
                <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full hover:bg-secondary opacity-0 group-hover:opacity-100">
                  <MoreVertical className="w-4 h-4 text-muted-foreground" />
                </Button>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-foreground mb-1">
              {dept.name}
            </h3>
            <p className="text-xs text-muted-foreground mb-4 line-clamp-2">
              {dept.description}
            </p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Colaboradores</span>
                <span className="font-semibold text-foreground">{dept.employeeCount}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Gestor</span>
                <span className="font-semibold text-foreground">{dept.manager}</span>
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-border">
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedDepartment(dept);
                  setShowEditModal(true);
                }}
                className="flex-1 h-[36px] gap-2 border-border text-foreground-secondary rounded-sm text-xs font-medium hover:bg-background transition-all"
              >
                <Edit className="w-3.5 h-3.5" />
                Editar
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedDepartment(dept);
                  setShowDeleteModal(true);
                }}
                className="flex-1 h-[36px] gap-2 border-destructive-light text-[#DC2626] rounded-sm text-xs font-medium hover:bg-[#FEF2F2] transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Excluir
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <DepartmentModal
          onClose={() => setShowAddModal(false)}
          onSave={handleAddDepartment}
          title="Novo Departamento"
        />
      )}

      {/* Edit Modal */}
      {showEditModal && selectedDepartment && (
        <DepartmentModal
          onClose={() => {
            setShowEditModal(false);
            setSelectedDepartment(null);
          }}
          onSave={handleEditDepartment}
          title="Editar Departamento"
          initialData={selectedDepartment}
        />
      )}

      {/* Delete Modal */}
      {showDeleteModal && selectedDepartment && (
        <DeleteConfirmModal
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedDepartment(null);
          }}
          onConfirm={() => {
            handleDeleteDepartment();
            setShowDeleteModal(false);
          }}
          departmentName={selectedDepartment.name}
        />
      )}
    </div>
  );
}

interface DepartmentModalProps {
  onClose: () => void;
  onSave: (dept: { name: string; description: string; manager: string; color: string }) => void;
  title: string;
  initialData?: Department;
}

function DepartmentModal({ onClose, onSave, title, initialData }: DepartmentModalProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [manager, setManager] = useState(initialData?.manager || '');
  const [color, setColor] = useState(initialData?.color || '#10B981');

  const colors = [
    '#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', 
    '#EF4444', '#EC4899', '#14B8A6', '#F97316'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, description, manager, color });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-card rounded-2xl max-w-[520px] w-full p-6 shadow-2xl animate-scaleIn">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-lightest rounded-lg flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">
              {title}
            </h3>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-secondary"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </Button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                Nome do Departamento
              </label>
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Tecnologia"
                className="h-[48px] px-4 bg-background border-border rounded-lg text-sm focus:ring-2 focus:ring-ring/20 focus:border-ring"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                Descrição
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Breve descrição sobre o departamento"
                rows={3}
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                Gestor Responsável
              </label>
              <Input
                type="text"
                value={manager}
                onChange={(e) => setManager(e.target.value)}
                placeholder="Nome do gestor"
                className="h-[48px] px-4 bg-background border-border rounded-lg text-sm focus:ring-2 focus:ring-ring/20 focus:border-ring"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-3">
                Cor do Departamento
              </label>
              <div className="flex gap-3">
                {colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`w-10 h-10 rounded-md transition-all ${
                      color === c ? 'ring-2 ring-offset-2 ring-primary scale-110' : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 h-[44px] border-border text-foreground-secondary rounded-lg text-sm font-medium hover:bg-background transition-all"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1 h-[44px] bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-all shadow-md shadow-primary/20"
            >
              Salvar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface DeleteConfirmModalProps {
  onClose: () => void;
  onConfirm: () => void;
  departmentName: string;
}

function DeleteConfirmModal({ onClose, onConfirm, departmentName }: DeleteConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-card rounded-2xl max-w-[440px] w-full p-6 shadow-2xl animate-scaleIn">
        <div className="w-12 h-12 bg-[#FEF2F2] rounded-full flex items-center justify-center mb-4">
          <Trash2 className="w-6 h-6 text-[#DC2626]" />
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-2">
          Excluir Departamento
        </h3>
        <p className="text-sm text-muted-foreground mb-6">
          Tem certeza que deseja excluir o departamento <strong>{departmentName}</strong>?
          Esta ação não pode ser desfeita.
        </p>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1 h-[44px] border-border text-foreground-secondary rounded-lg text-sm font-medium hover:bg-background transition-all"
          >
            Cancelar
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            className="flex-1 h-[44px] rounded-lg text-sm font-semibold hover:bg-[#B91C1C] transition-all"
          >
            Sim, Excluir
          </Button>
        </div>
      </div>
    </div>
  );
}
