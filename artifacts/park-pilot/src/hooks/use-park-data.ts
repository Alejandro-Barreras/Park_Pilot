import { useQueryClient } from "@tanstack/react-query";
import { 
  useGetVisitors, 
  useRegisterVisitor, 
  useRemoveVisitor,
  useGetAttractions,
  useGetSuggestedRoute,
  getGetVisitorsQueryKey,
  getGetSuggestedRouteQueryKey
} from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

// Wrapper for Visitors to handle cache invalidation & toasts
export function useVisitors() {
  return useGetVisitors();
}

export function useRegisterNewVisitor() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useRegisterVisitor({
    mutation: {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: getGetVisitorsQueryKey() });
        // Invalidate suggested route when group changes
        queryClient.invalidateQueries({ queryKey: getGetSuggestedRouteQueryKey() }); 
        toast({
          title: "¡Visitante Registrado!",
          description: `${data.name} ha ingresado a ParkPilot.`,
          className: "bg-background border-primary text-primary border-2",
        });
      },
      onError: (error: any) => {
        toast({
          title: "Error al registrar",
          description: error.message || "Ha ocurrido un problema.",
          variant: "destructive",
        });
      }
    }
  });
}

export function useCheckoutVisitor() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useRemoveVisitor({
    mutation: {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: getGetVisitorsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetSuggestedRouteQueryKey() });
        toast({
          title: "Check-out Exitoso",
          description: `${data.name} ha salido del parque.`,
          className: "bg-background border-muted text-muted-foreground",
        });
      }
    }
  });
}

// Wrapper for Attractions
export function useAttractions() {
  return useGetAttractions();
}

// Wrapper for Routes
export function useSuggestedRoute() {
  return useGetSuggestedRoute({
    query: {
      // Prevent automatic fetching until explicitly enabled or just let it fetch automatically 
      // when the component mounts. We'll let it fetch automatically but handle loading states.
      staleTime: 0,
    }
  });
}
